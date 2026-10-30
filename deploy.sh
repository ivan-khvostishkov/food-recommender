#!/bin/bash
aws s3 sync --delete ./s3-static-website/ s3://food-recommender.nosocial.net/

