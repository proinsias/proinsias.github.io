---
layout: single
title: "Recreating an exoplanet transit on my kitchen table"
excerpt: A toy robot, a phone and a webcam make a real light curve
categories:
    - posts
tags:
    - astronomy
    - cozmo
    - exoplanets
    - python
---

Before I moved into data science, I studied exoplanets. Most of the planets we
know about were found the same way. A planet passes in front of its star, the
star dims by a tiny fraction for a few hours, and a telescope records the dip.
Fit a model to that light curve and you learn how big the planet is compared to
its star, and how it crosses the star's face.

[needs: why you built it, in a sentence or two]

So I built a transit on the kitchen table, with an old Cozmo robot from 2016 to
carry the planet.

## The setup

The star is a phone screen in landscape. Because my code draws it, the star is a
disc of known size with realistic limb darkening (dimmer at the edges, like the
Sun), and it has a smaller comparison star beside it.

The planet is a small disc of black card on a thin wire, taped to Cozmo's lift.

The telescope is the laptop webcam. It sits still, records 720p at 30 frames a
second, and watches both stars.

The orbit is Cozmo driving slowly past the phone, so the planet crosses the
star.

I used [pycozmo](https://pypi.org/project/pycozmo), which talks to the robot
over its own Wi-Fi, with no phone app in the loop. It works with Python 3.12 on
an Apple Silicon Mac.

## The physics hiding in a webcam

The fun part is that the problems real astronomers face show up on a kitchen
table too.

Webcams don't record light linearly. A 4% drop in light is not a 4% drop in
pixel value, so the code converts every frame back to linear brightness before
measuring it.

The webcam keeps adjusting its exposure. Dividing the star's brightness by the
comparison star's cancels that out, much as ground-based telescopes divide by
nearby stars to cancel changes in the atmosphere.

The planet sits a few centimetres in front of the screen, so to the camera it
looks bigger and moves faster than it is. The expected values have to include
that parallax factor.

A planet blocks more light near the centre of the star than near the edge, which
gives the dip its rounded bottom. The model integrates over the star's
brightness profile instead of assuming a flat disc.

A planet that crosses near the edge of the star, a smaller planet and a faster
one can produce similar light curves. The fit starts from several guesses so it
doesn't settle on the wrong one, and I can pin the speed to the speed I told
Cozmo to drive.

## Does it work?

The code includes a simulator that renders synthetic frames and runs the whole
pipeline on them. On a simulated run, the fit recovers a planet-to-star radius
ratio of 0.211, against 0.2105 expected, and an impact parameter (how far from
the centre the planet crosses) of 0.51, against 0.50.

[needs: light curve and fitted values from a real run on the table]

## What to try next

Move the planet up and down and watch the dip shorten and turn V-shaped. Cut a
smaller disc and see how small a planet you can still detect. Tape on a second
wire for two planets, or a ring. Then download a real light curve from the TESS
or Kepler missions and fit it with the same model.

<small>_Drafted with AI and edited by me._</small>
