# 🚀 Build in Public - Commit to your socials

<div align="center">

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Twitter API](https://img.shields.io/badge/Twitter-1DA1F2?style=for-the-badge&logo=twitter&logoColor=white)](https://developer.twitter.com/)
[![GitHub API](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://docs.github.com/en/rest)

**Automatically analyze your code commits and share intelligent summaries on Twitter**

</div>

## ✨ What is this?

GitHub Commit Twitter Bot is a smart automation tool that:

- 🔍 **Analyzes** your GitHub commits in real-time
- 🤖 **Uses AI** to understand code changes and their impact  
- 🐦 **Automatically tweets** meaningful summaries of your coding progress
- 📊 **Provides insights** about refactoring, new features, and bug fixes

Perfect for developers who want to document their coding journey and share progress with their community!

## Coming soon

- 📅 Weekly coding summaries
- 📈 Progress tracking over time
- 🌐 Support for more social platforms (Mastodon, Linkedin)

## 🎯 Why I Built This

As a developer, I wanted to:

- 📝 Document my coding progress publicly
- 🤔 Understand the story behind my code changes
- 🚀 Share learnings with the developer community
- 🔧 Practice working with multiple APIs (GitHub, Twitter, AI)

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Backend** | Node.js, Express |
| **GitHub** | Octokit REST API |
| **Twitter** | Twitter API v2 |
| **AI** | OpenRouter (Multiple LLMs) |
| **Analysis** | Custom commit parsing engine |

## 🚀 Quick Start

### Prerequisites

- Node.js 16+
- GitHub Personal Access Token
- Twitter Developer Account
- OpenRouter API Key

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/github-commit-bot.git
cd github-commit-bot

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
