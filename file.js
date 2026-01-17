// Dummy GitHub Testing Code

const https = require('https');

// Mock GitHub API endpoint
const GITHUB_API = 'api.github.com';
const TOKEN = 'ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxx';

// Test function to fetch user repositories
function fetchUserRepos(username) {
  const options = {
    hostname: GITHUB_API,
    path: `/users/${username}/repos`,
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${TOKEN}`,
      'User-Agent': 'DevOps-Testing'
    }
  };

  const req = https.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    res.on('end', () => {
      console.log('Repositories:', JSON.parse(data));
    });
  });

  req.on('error', (error) => {
    console.error('Error:', error.message);
  });

  req.end();
}

// Test function to create a repository
function createRepository(repoName) {
  const payload = JSON.stringify({
    name: repoName,
    description: 'Test repository from DevOps',
    private: false
  });

  const options = {
    hostname: GITHUB_API,
    path: '/user/repos',
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${TOKEN}`,
      'User-Agent': 'DevOps-Testing',
      'Content-Type': 'application/json',
      'Content-Length': payload.length
    }
  };

  const req = https.request(options, (res) => {
    console.log(`Repository created with status: ${res.statusCode}`);
  });

  req.write(payload);
  req.end();
}

// Test function to get GitHub user info
function getUserInfo(username) {
  const options = {
    hostname: GITHUB_API,
    path: `/users/${username}`,
    method: 'GET',
    headers: {
      'User-Agent': 'DevOps-Testing'
    }
  };

  const req = https.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    res.on('end', () => {
      console.log('User Info:', JSON.parse(data));
    });
  });

  req.end();
}

// Example usage
console.log('GitHub API Testing');
fetchUserRepos('torvalds');
getUserInfo('torvalds');
createRepository('dummy-devops-repo');