<script setup>
defineProps({name:String})
const paths={
  pg:'M12 3v9M7.5 5a9 9 0 1 0 9 0',
  car:'M3 10 5.5 5h13l2.5 5M3 10h18v8H3ZM6 14h2m8 0h2M5 18v2m14-2v2',
  window:'M4 3h16v17H4ZM12 3v17M2 21h20M9 11v2m6-2v2',
  switch:'M4 3h16v18H4ZM8 7h8v10H8ZM11 10h2',
  light:'M9 16c0-3-4-4-4-8a7 7 0 0 1 14 0c0 4-4 5-4 8Zm0 3h6m-5 3h4',
  expand:'M4 10V4h6M4 4l6 6m4 10h6v-6m0 6-6-6',
  close:'m6 6 12 12M18 6 6 18',
  tag:'M3 3h9l9 9-9 9-9-9ZM8 8h.01',
  arrow:'M4 12h16m-6-6 6 6-6 6',
  out:'M6 18 18 6M6 6h12v12',
  calendar:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18M8 15l3 3 5-5',
  grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
  chat:'M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-6 4V6a2 2 0 0 1 2-2ZM7 9h10M7 13h6',
  folder:'M3 8V5h6l3 3h7a2 2 0 0 1 2 2v1M3 8v11h16l3-8H6l-3 8',
  report:'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Zm0 0v6h6M8 13h8M8 17h5',
  charge:'M3 21h13M5 21V5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v16M10 7l-2 4h3l-2 4m5-6h1a2 2 0 0 1 2 2v5a2 2 0 0 0 4 0V7m-2-3v3h3V4',
  power:'M3.7 18a10 10 0 1 1 16.6 0ZM12 6v2M6 9l1.5 1.5M18 9l-5 5m.5 1a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0',
  heat:'M9 13V5a3 3 0 1 1 6 0v8a5 5 0 1 1-6 0Zm3-5v9m1 0a1 1 0 1 1-2 0 1 1 0 1 1 2 0m5-12h2m-2 4h2',
  water:'M12 2c-2 3-7 9-7 13a7 7 0 1 0 14 0c0-4-5-10-7-13ZM9 15a3 3 0 0 0 3 3',
  wait:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0ZM12 7v5l3 2',
  cup:'M7 3h10v6a5 5 0 0 1-10 0zM7 5H3a6 6 0 0 0 5 6m9-6h4a6 6 0 0 1-5 6m-4 3v6m-5 1h10'
}
</script>
<template><svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path :d="paths[name]"/></svg></template>
