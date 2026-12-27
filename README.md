# DSA Tracker

A personal Data Structures & Algorithms practice and revision tracker built with React, Vite, and Tailwind CSS.

**Live Demo:** https://anit-kumar-16.github.io/dsa-tracker/

## Features

- **Progress Dashboard:** Live tracking for Overall Progress (with progress bar) plus Easy, Medium, and Hard completion counts.
- **Starter Sheet:** Preloaded with 20 classic placement DSA problems and approach notes.
- **1-Click Status Cycling:** Toggle any problem between `Todo`, `Revisit`, and `Solved` directly in the table.
- **Live Search & Multi-Filtering:** Filter by keyword (title or notes), Topic, Difficulty, and Status with one-click reset.
- **Full CRUD Modal:** Add new problems from any platform (LeetCode, GFG, Codeforces, etc.), edit details/notes, or delete with confirmation.
- **Persistent Storage & Backup:** Auto-saves progress to `localStorage`, with Export and Import `.json` backup support.
- **Responsive Dark & Light Mode:** Clean layout across desktop and mobile with persisted theme preference.

## Tech Stack

- React
- Vite
- Tailwind CSS v4
- Lucide React

## Run Locally

```bash
git clone [https://github.com/Anit-Kumar-16/dsa-tracker.git](https://github.com/Anit-Kumar-16/dsa-tracker.git)
cd dsa-tracker
npm install
npm run dev
