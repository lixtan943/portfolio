// src/data/projectFilters.js
import { projects, stackOf } from './projectsData';

export const categories = ['ALL', ...Array.from(new Set(projects.map((p) => p.category)))];
export const tools = [
  'ALL',
  ...Array.from(new Set(projects.flatMap(stackOf))).sort((a, b) => a.localeCompare(b)),
];

export const readFilters = (params) => ({
  category: params.get('category') || 'ALL',
  tool: params.get('tool') || 'ALL',
  q: params.get('q') || '',
});

export const toParams = ({ category, tool, q }) => {
  const o = {};
  if (category && category !== 'ALL') o.category = category;
  if (tool && tool !== 'ALL') o.tool = tool;
  if (q && q.trim()) o.q = q;
  return o;
};

export const toQuery = (filters) => {
  const s = new URLSearchParams(toParams(filters)).toString();
  return s ? `?${s}` : '';
};

export const applyFilters = ({ category, tool, q }) => {
  const needle = q.trim().toLowerCase();
  return projects.filter((p) => {
    if (category !== 'ALL' && p.category !== category) return false;
    if (tool !== 'ALL' && !stackOf(p).includes(tool)) return false;
    if (needle) {
      const haystack = [p.title, p.module, p.category, p.summary, ...stackOf(p), ...(p.keywords || [])]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(needle)) return false;
    }
    return true;
  });
};