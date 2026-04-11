// services/webApi.js

const BASE_URL = "https://account.now-ye.com";

export const webApi = {
  getFeatures: () =>
    fetch(`${BASE_URL}/api/v1/webbasic/features`).then(res => res.json()),

  getWorks: () =>
    fetch(`${BASE_URL}/api/v1/webbasic/works`).then(res => res.json()),

  getProjects: () =>
    fetch(`${BASE_URL}/api/v1/webbasic/projects`).then(res => res.json()),

  getCounts: () =>
    fetch(`${BASE_URL}/api/v1/webbasic/counts`).then(res => res.json()),

  getAssociates: () =>
    fetch(`${BASE_URL}/api/v1/webbasic/associates`).then(res => res.json()),
};