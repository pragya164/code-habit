# Streak Builder

Build ABTalks Challenge – A Premium Mobile-First Student Consistency Platform

You are a world-class Product Designer, UX Researcher, Mobile App Designer, Frontend Architect, and Senior React Engineer.

Before generating code, think deeply about the complete user journey.

Build a production-quality startup-grade web application called:

ABTalks Challenge

A platform where Indian college students participate in a 60-day coding challenge by building projects every day and maintaining a public learning streak using GitHub commits and LinkedIn posts.

The platform is primarily used on mobile devices late at night after college.

Core Mission

Help students build consistency.

Every screen should answer:

What should I do today?

Am I maintaining my streak?

How much progress have I made?

What do I gain if I continue?

The experience should feel motivating, rewarding, and addictive in a positive way.

Primary User

Indian college student

Age:
18–25

Goals:

Learn practical skills

Build projects

Stay consistent

Grow GitHub profile

Build LinkedIn presence

Become visible to recruiters

Pain Points:

Lack of consistency

No accountability

Lose motivation quickly

Unsure what to build daily

Mobile-First Requirement (Highest Priority)

This project will be reviewed at:

390px mobile width

Design mobile-first before desktop.

Requirements:

Native-app feel

Touch-friendly interactions

Large tap targets

Bottom navigation

Smooth scrolling

Excellent spacing

No horizontal scroll

Responsive across all devices

Optimized for one-hand usage

Fast loading

Use Tailwind default responsive breakpoints.

Every screen should feel like a modern mobile application rather than a desktop site.

Design Direction

Create a premium YC-funded startup aesthetic.

Inspired by:

Linear

Notion

Duolingo

Stripe

GitHub

Raycast

Visual Style:

Dark mode by default

Modern startup feel

Premium UI

Glassmorphism

Soft shadows

Smooth gradients

Large typography

Rounded corners

Elegant cards

Beautiful empty states

Premium animations

Micro-interactions

Skeleton loaders

Avoid:

Bootstrap appearance

Generic dashboards

Corporate enterprise UI

Small fonts

Cluttered layouts

Brand Colors

Primary:
#5B21B6

Hover:
#6D28D9

Accent:
#A855F7

Background:
#0F0A19

Card:
#181028

Surface:
#221536

Border:
#35214F

Primary Text:
#FFFFFF

Secondary Text:
#C4B5FD

Success:
#22C55E

Warning:
#F59E0B

Error:
#EF4444

The entire experience should revolve around dark purple branding.

Required Routes

Create exactly:

/
/dashboard
/day/12

Do not change route names.

Route 1 – Landing Page (/)

Goal:

Convince a student to commit to a 60-day challenge.

Sections:

Hero

Headline:

Build Every Day. Get Hired Faster.

Subheadline:

Join a 60-day coding challenge where consistency becomes projects, visibility, and opportunities.

Buttons:

Start Challenge

Explore Tracks

Show a realistic mobile dashboard preview.

Trust Section

Display:

10,000+ Students

500,000+ GitHub Commits

50,000+ LinkedIn Posts

60-Day Challenge

Animated counters.

How It Works

Pick a Track

Build Daily

Submit GitHub Proof

Submit LinkedIn Proof

Grow Your Streak

Complete 60 Days

Challenge Tracks

Cards:

AI Engineering

Web Development

Data Science

Mobile Development

Cyber Security

Each card includes:

icon

difficulty

projects count

description

Student Success Stories

Realistic testimonial cards.

Include:

avatar

college

streak

placement outcome

Consistency Visualization

GitHub-style contribution graph.

Show how small daily efforts compound.

CTA

Large final section.

Text:

Your Day 1 Starts Tonight.

Button:

Join Challenge

Route 2 – Dashboard (/dashboard)

Header:

Good Evening, Rahul 👋

Show profile image.

Streak Card

Show:

Current Streak

Longest Streak

Animated flame effect.

Progress

18 / 60 Days Completed

Animated progress bar.

Completion percentage.

Today's Challenge

Show:

Day Number

Title

Difficulty

Estimated Time

Button:

Start Today's Challenge

Contribution Heatmap

GitHub-style calendar.

States:

completed

missed

future

Momentum Score (Unique Feature)

Create a custom score based on:

consistency

streak

completion percentage

This should become the signature feature of ABTalks.

Achievements

Badges:

First Commit

7 Day Warrior

14 Day Builder

LinkedIn Creator

Halfway Hero

Leaderboard

Top 5 students.

Route 3 – Challenge Day (/day/12)

Show:

Day Number

Current Streak

Progress %

Challenge Information

Title:

Build a Responsive Portfolio Website

Difficulty:

Beginner

Time:

60 Minutes

Skills:

HTML

CSS

Responsive Design

Learning Outcomes

Clear learning objectives.

Interactive Checklist

Requirements:

Hero Section

Projects Section

Contact Section

Responsive Layout

Save state using localStorage.

Resources

Tutorials

Documentation

Inspiration

Submission Form

Student Details

Full Name

Phone Number

Email Address

College Name

Current Year

Learning Track

GitHub Submission

Repository URL

Commit URL

LinkedIn Submission

LinkedIn Post URL

Reflection

What did you learn today?

Textarea

Save locally.

Form UX Requirements

Professional form design.

Use:

Floating labels

Validation

Error states

Success states

Accessible labels

Phone Number:

Indian format validation

Numeric keypad

Email:

Real validation

All forms should look premium.

Edge Cases

Handle:

New Student

No streak

No achievements

No completed days

Missed Day

Broken streak

Recovery challenge option

Empty Profile

Placeholder avatar

Profile completion prompt

SEO Requirements

Implement:

Dynamic page titles

Meta descriptions

Open Graph tags

Twitter cards

JSON-LD structured data

Semantic HTML

Alt text

Canonical URLs

Sitemap support

Robots.txt support

Target:

SEO Score 100

Accessibility

WCAG AA

Keyboard navigation

Focus states

Proper contrast

Accessible forms

Screen reader support

Performance

Target Lighthouse:

Performance 90+

Accessibility 95+

Best Practices 95+

SEO 100

Technical Stack

React

TypeScript

Vite

Tailwind CSS

shadcn/ui

React Router

Framer Motion

Lucide Icons

Mock JSON Data

localStorage

No backend

No authentication

No database

Important Guardrails

Do not generate placeholder-quality UI.

Do not generate generic dashboards.

Do not generate Bootstrap-like layouts.

Focus on:

Mobile UX

Motivation

Premium Visual Design

Smooth Interactions

SEO

Accessibility

The final result should look like a real funded startup product that students would proudly use every night to maintain their coding streak.

kindly match the  ui using the image  i have provided above, kindly mathch the shade an d designing , this is just inspiration kindly  do not  restrict your creativity,
kindly understand my feeling anf built the site properly according to my expectation.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a5cbb523-a6c7-4c4b-a20f-af9d73a3f5c3).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
