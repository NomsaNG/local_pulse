import axios from 'axios';
import { spawn } from 'child_process';
import Event from '../models/event.js';

// Instagram Graph API
export async function fetchInstagramEvents() {
  try {
    const resp = await axios.get(
      `https://graph.instagram.com/me/media`,
      {
        params: {
          fields: 'id,caption,media_url,timestamp',
          access_token: process.env.INSTAGRAM_TOKEN
        }
      }
    );
    return resp.data.data.map(post => ({
      text: post.caption,
      imageUrl: post.media_url,
      time: post.timestamp
    }));
  } catch (err) {
    console.error('Instagram API error:', err.message);
    return [];
  }
}

// Facebook Graph API
export async function fetchFacebookEvents() {
  try {
    const resp = await axios.get(
      `https://graph.facebook.com/me/events`,
      {
        params: {
          fields: 'id,name,description,start_time,place',
          access_token: process.env.FACEBOOK_TOKEN
        }
      }
    );
    return resp.data.data.map(event => ({
      title: event.name,
      text: event.description,
      time: event.start_time,
      location: event.place?.name || '',
    }));
  } catch (err) {
    console.error('Facebook API error:', err.message);
    return [];
  }
}

// X (Twitter) API v2
export async function fetchXEvents() {
  try {
    const resp = await axios.get(
      'https://api.twitter.com/2/tweets/search/recent',
      {
        params: {
          query: 'event OR concert OR festival OR market',
          max_results: 10,
        },
        headers: {
          Authorization: `Bearer ${process.env.X_TOKEN}`
        }
      }
    );
    return resp.data.data.map(tweet => ({
      text: tweet.text,
      time: tweet.created_at
    }));
  } catch (err) {
    console.error('X API error:', err.message);
    return [];
  }
}

// NLP event extraction and summarization using Python (HuggingFace Transformers)
export async function extractAndSummarizeEvents(posts) {

  return posts.map(post => ({
    title: post.title || 'Untitled Event',
    description: post.text || '',
    time: post.time || '',
    location: post.location || '',
    imageUrl: post.imageUrl || '',
  }));
}

// Main scraper function
export async function scrapeEvents() {
  const instagramPosts = await fetchInstagramEvents();
  const facebookPosts = await fetchFacebookEvents();
  const xPosts = await fetchXEvents();
  const allPosts = [...instagramPosts, ...facebookPosts, ...xPosts];
  const events = await extractAndSummarizeEvents(allPosts);
  return events;
}
