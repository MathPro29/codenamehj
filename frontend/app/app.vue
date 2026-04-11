<template>
  <div style="height:100dvh;display:flex;flex-direction:column;overflow:hidden;">
    <Navbar />
    <div style="flex:1;min-height:0;position:relative;overflow:hidden;">
      <NuxtPage :keepalive="{ max: 10 }" />
    </div>
  </div>
</template>
