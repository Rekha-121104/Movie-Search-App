#!/usr/bin/env node

/**
 * Setup script for Movie Search App
 * Helps users configure the application quickly
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('🎬 Movie Search App Setup');
console.log('========================\n');

console.log('This script will help you configure your OMDB API key.\n');

rl.question('Enter your OMDB API key (get one free at omdbapi.com): ', (apiKey) => {
  if (!apiKey.trim()) {
    console.log('❌ No API key provided. Please run this script again with a valid API key.');
    rl.close();
    return;
  }

  const apiFilePath = path.join(__dirname, 'src', 'services', 'omdbApi.js');
  
  try {
    let content = fs.readFileSync(apiFilePath, 'utf8');
    content = content.replace('YOUR_API_KEY_HERE', apiKey.trim());
    fs.writeFileSync(apiFilePath, content);
    
    console.log('✅ API key configured successfully!');
    console.log('\nNext steps:');
    console.log('1. Run: npm install');
    console.log('2. Run: npm start');
    console.log('3. Open http://localhost:3000 in your browser');
    console.log('\nHappy movie searching! 🍿');
    
  } catch (error) {
    console.log('❌ Error configuring API key:', error.message);
    console.log('Please manually edit src/services/omdbApi.js and replace YOUR_API_KEY_HERE with your API key.');
  }
  
  rl.close();
});
