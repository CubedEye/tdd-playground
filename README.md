# TDD Playground

A repo of basic test runners and watch modes for various languages, to be used as a very lightweight playground to try out TDD basics.

Each language folder, has a basic test file with a single test and a basic code file with a single function. This is enough to demonstrate that the test will run and you can toggle the function to return true and false to see the test fail.

## Typescript

### Install

1. `cd typescript`
2. `yarn`

### Run Tests

1. `yarn test`

### Run Tests in Watch Mode

1. `yarn test:watch`

## Ruby

### Install

1. `cd ruby`
2. `bundle`

### Run Tests

1. `bundle exec rspec`

### Run Test in Watch Mode

1. `bundle exec guard`

## Python

### Install

1. `cd python`
2. `python3 -m venv env`
3. `source env/bin/activate`
4. `pip install -r requirements.txt`

### Run Tests

1. `pytest --pspec`

### Run Test in Watch Mode

1. `ptw -- --pspec`
