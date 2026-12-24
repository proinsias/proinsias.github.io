/*
 * Small progressive enhancements for the site. Every page works without
 * this file; it only adds:
 *   1. a language label and a Copy button on each code block,
 *   2. the "On this page" list on pages with `toc: true`,
 *   3. in-browser search on /search/.
 */
(function () {
  'use strict';

  /** Friendly names for the language label on code blocks. */
  var LANGUAGE_NAMES = {
    bash: 'SHELL',
    console: 'SHELL',
    sh: 'SHELL',
    shell: 'SHELL',
    zsh: 'SHELL',
    plaintext: 'TEXT',
    text: 'TEXT',
    py: 'PYTHON',
    js: 'JAVASCRIPT',
    yml: 'YAML',
    md: 'MARKDOWN',
  };

  /**
   * Adds a header bar with the block's language and a Copy button to each
   * highlighted code block.
   */
  function enhanceCodeBlocks() {
    var blocks = document.querySelectorAll('.prose div.highlighter-rouge, .prose figure.highlight');
    Array.prototype.forEach.call(blocks, function (block) {
      // A figure.highlight can sit inside a div.highlighter-rouge; label it once.
      if (block.closest('.code-block')) {
        return;
      }
      var pre = block.querySelector('pre');
      if (!pre) {
        return;
      }

      var match = /language-([\w+-]+)/.exec(block.className);
      var language = match ? match[1].toLowerCase() : 'text';
      var label = LANGUAGE_NAMES[language] || language.toUpperCase();

      var bar = document.createElement('div');
      bar.className = 'code-block__bar';
      var name = document.createElement('span');
      name.textContent = label;
      bar.appendChild(name);

      if (navigator.clipboard && window.isSecureContext) {
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'code-block__copy';
        button.textContent = 'Copy';
        button.setAttribute('aria-label', 'Copy ' + label.toLowerCase() + ' code');
        button.addEventListener('click', function () {
          var code = pre.querySelector('code') || pre;
          // Line-numbered blocks keep the numbers in a separate cell; skip them.
          var codeCell = pre.querySelector('td.rouge-code') || code;
          navigator.clipboard.writeText(codeCell.innerText.replace(/\n$/, '')).then(
            function () {
              button.textContent = 'Copied';
            },
            function () {
              button.textContent = 'Copy failed';
            },
          );
          window.setTimeout(function () {
            button.textContent = 'Copy';
          }, 2000);
        });
        bar.appendChild(button);
      }

      block.classList.add('code-block');
      block.insertBefore(bar, block.firstChild);
    });
  }

  /** Fills the "On this page" list from the article's h2 and h3 headings. */
  function buildTableOfContents() {
    var toc = document.querySelector('[data-toc]');
    if (!toc) {
      return;
    }
    var list = toc.querySelector('ol');
    var headings = document.querySelectorAll('.prose h2[id], .prose h3[id]');
    if (headings.length < 2) {
      return;
    }
    Array.prototype.forEach.call(headings, function (heading) {
      var item = document.createElement('li');
      if (heading.tagName === 'H3') {
        item.className = 'toc__sub';
      }
      var link = document.createElement('a');
      link.href = '#' + heading.id;
      link.textContent = heading.textContent;
      item.appendChild(link);
      list.appendChild(item);
    });
    toc.hidden = false;
  }

  /**
   * Creates an element with a class and, optionally, text. Text is set with
   * textContent, so nothing from the search index is ever parsed as HTML.
   */
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  /** Builds one search result row, matching the post-list.html markup. */
  function buildResultRow(post) {
    var row = el('li', 'post-row');

    var meta = el('div', 'post-row__meta');
    var time = el('time', '', post.date);
    time.setAttribute('datetime', post.iso);
    meta.appendChild(time);
    meta.appendChild(el('span', 'post-row__kind', post.kind || ''));
    row.appendChild(meta);

    var main = el('div', 'post-row__main');
    var title = el('h3', 'post-row__title');
    var link = el('a', '', post.title);
    // Only same-site paths come from search.json; refuse anything else.
    link.href = /^\/(?!\/)/.test(post.url) ? post.url : '#';
    title.appendChild(link);
    main.appendChild(title);
    if (post.dek) {
      main.appendChild(el('p', 'post-row__dek', post.dek));
    }
    row.appendChild(main);
    return row;
  }

  /**
   * Turns the search form into an instant, in-browser search over
   * /search.json. Each word in the query must appear in the post's title,
   * dek or tags; title matches rank first.
   */
  function setUpSearch() {
    var form = document.querySelector('[data-search]');
    var results = document.querySelector('[data-search-results]');
    if (!form || !results || !window.fetch) {
      return;
    }
    var input = form.querySelector('input[type=search]');
    var status = form.querySelector('.search__status');
    var index = null;

    function render() {
      var words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
      if (!index) {
        return;
      }
      if (!words.length) {
        results.replaceChildren();
        status.textContent = index.length + ' posts to search.';
        return;
      }
      var hits = [];
      index.forEach(function (post) {
        var title = post.title.toLowerCase();
        var haystack = title + ' ' + post.dek.toLowerCase() + ' ' + post.tags.join(' ').toLowerCase();
        var score = 0;
        for (var i = 0; i < words.length; i += 1) {
          if (haystack.indexOf(words[i]) === -1) {
            return;
          }
          score += title.indexOf(words[i]) !== -1 ? 2 : 1;
        }
        hits.push({ post: post, score: score });
      });
      hits.sort(function (a, b) {
        return b.score - a.score || (a.post.iso < b.post.iso ? 1 : -1);
      });
      status.textContent = hits.length === 1 ? '1 post found.' : hits.length + ' posts found.';
      var fragment = document.createDocumentFragment();
      hits.slice(0, 100).forEach(function (hit) {
        fragment.appendChild(buildResultRow(hit.post));
      });
      results.replaceChildren(fragment);
    }

    status.textContent = 'Loading the search index…';
    fetch(form.getAttribute('data-index'))
      .then(function (response) {
        if (!response.ok) {
          throw new Error('HTTP ' + response.status);
        }
        return response.json();
      })
      .then(function (data) {
        index = data;
        // Searching in the page from now on, so the form no longer leaves the site.
        form.addEventListener('submit', function (event) {
          event.preventDefault();
          render();
        });
        input.addEventListener('input', render);
        var query = new URLSearchParams(window.location.search).get('q');
        if (query) {
          input.value = query;
        }
        render();
      })
      .catch(function () {
        status.textContent = "Search couldn't load here, so the button will search the site on DuckDuckGo instead.";
      });
  }

  function init() {
    enhanceCodeBlocks();
    buildTableOfContents();
    setUpSearch();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
