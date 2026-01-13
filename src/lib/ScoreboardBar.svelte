<script lang="ts">
  // Updated image assets from Figma
  const imgIconFront3D = "https://www.figma.com/api/mcp/asset/07be207e-6cd9-485e-acfc-f36f1c667b74";
  const imgGroup = "https://www.figma.com/api/mcp/asset/6e67fcbf-cf63-4ac3-96dd-0d3228190574";
  const imgGroup1 = "https://www.figma.com/api/mcp/asset/e3c99014-d9f3-44d0-8b33-ec8cde066d84";
  const imgGroup2 = "https://www.figma.com/api/mcp/asset/7a03c9ac-3912-46fc-a4c5-7ca0cba6a4c3";
</script>

<!-- Main container - exact width from Figma: 1079px -->
<div class="relative w-[1079px] h-[71px]">
  <!-- Scoreboard Bar Background Layers - exact positions from Figma -->
  <!-- Base layer -->
  <div class="absolute bg-[#09060d] h-[71px] w-full"></div>
  
  <!-- Purple layer 1 -->
  <div class="absolute bg-[#8d51f4] h-[65px] left-[10px] top-[5px] w-[1064px]"></div>
  
  <!-- Purple layer 2 -->
  <div class="absolute bg-[#4710a4] h-[65px] left-[5px] top-[10px] w-[1069px]"></div>
  
  <!-- Inner blue layer -->
  <div class="absolute bg-[#151633] h-[60px] left-[10px] top-[10px] w-[1059px]"></div>
  
  <!-- Vertical divider lines at top - exact positions from Figma -->
  <div class="absolute flex items-center justify-between left-[20px] top-[-16px] w-[1041px]">
    <div class="bg-[#4d51b4] h-3 w-px"></div>
    <div class="bg-[#4d51b4] h-3 w-px"></div>
    <div class="bg-[#4d51b4] h-3 w-px"></div>
    <div class="bg-[#4d51b4] h-3 w-px"></div>
  </div>
  
  <!-- Shadow/Ball effect bars (Bóng) - exact positions from Figma -->
  <div class="absolute left-[30px] top-[35px] flex gap-[30px]">
    <!-- Shadow bar 1 -->
    <div class="bg-black border-2 border-black border-t-2 border-l-2 border-r-0 border-b-0 w-[541px] overflow-clip">
      <div class="bg-black border-2 border-black border-b-2 border-r-2 border-l-0 border-t-0 h-[14px] w-[1032px]"></div>
    </div>
    <!-- Shadow bar 2 -->
    <div class="bg-black border-2 border-black border-t-2 border-l-2 border-r-0 border-b-0 w-[541px] overflow-clip">
      <div class="bg-black border-2 border-black border-b-2 border-r-2 border-l-0 border-t-0 h-[14px] w-[1032px]"></div>
    </div>
  </div>
  
  <!-- Main slider bars (Thanh chính) - exact positions from Figma -->
  <!-- Orange bar (0-75%) - 747px width, left: 30px, top: 36px -->
  <div class="absolute bg-[#ffab0f] border-2 border-[#fff20f] border-t-2 border-l-2 border-r-0 border-b-0 left-[30px] top-[36px] w-[747px] overflow-clip">
    <div class="bg-[#ffab0f] border-2 border-[#d97f00] border-b-2 border-r-2 border-l-0 border-t-0 h-[14px] w-[1032px]"></div>
  </div>
  
  <!-- Green bar (75-100%) - 272px width, left: 777px (30 + 747), top: 36px -->
  <div class="absolute bg-[#01e683] border-2 border-[#35ffa7] border-t-2 border-l-2 border-r-0 border-b-0 left-[777px] top-[36px] w-[272px] overflow-clip">
    <div class="bg-[#01e683] border-2 border-[#008f51] border-b-2 border-r-2 border-l-0 border-t-0 h-[14px] w-[1032px]"></div>
  </div>
  
  <!-- 3D Icon on the right - exact position from Figma -->
  <div class="absolute h-[51px] right-[30px] top-[5px] w-[39px]">
    <img alt="Icon_Front_3D" class="block max-w-none size-full" src={imgIconFront3D} />
  </div>
  
  <!-- Rock on hand icons at positions 0, 25, 75, 100 - exact positions from Figma -->
  <!-- Container: left: 30px, top: 55px, width: 1059px -->
  <div class="absolute flex items-center justify-between left-[30px] top-[55px] w-[1059px]">
    <!-- Position 0 - left aligned -->
    <div class="flex flex-col items-center gap-0.5">
      <div class="h-[20.308px] w-[24.819px] flex items-center justify-center">
        <div class="h-[24.819px] w-[20.308px] rotate-90 scale-y-[-1]">
          <img alt="Group" class="block max-w-none size-full" src={imgGroup} />
        </div>
      </div>
      <div class="h-[20.308px] w-[24.819px] flex items-center justify-center">
        <div class="h-[24.819px] w-[20.308px] rotate-90 scale-y-[-1]">
          <img alt="Group" class="block max-w-none size-full" src={imgGroup1} />
        </div>
      </div>
    </div>
    
    <!-- Position 25 - spaced evenly -->
    <div class="flex flex-col items-center gap-0.5">
      <div class="h-[20.308px] w-[24.819px] flex items-center justify-center">
        <div class="h-[24.819px] w-[20.308px] rotate-90 scale-y-[-1]">
          <img alt="Group" class="block max-w-none size-full" src={imgGroup} />
        </div>
      </div>
      <div class="h-[20.308px] w-[24.819px] flex items-center justify-center">
        <div class="h-[24.819px] w-[20.308px] rotate-90 scale-y-[-1]">
          <img alt="Group" class="block max-w-none size-full" src={imgGroup2} />
        </div>
      </div>
    </div>
    
    <!-- Position 75 - at transition point -->
    <div class="flex flex-col items-center gap-0.5">
      <div class="h-[20.308px] w-[24.819px] flex items-center justify-center">
        <div class="h-[24.819px] w-[20.308px] rotate-90 scale-y-[-1]">
          <img alt="Group" class="block max-w-none size-full" src={imgGroup} />
        </div>
      </div>
      <div class="h-[20.308px] w-[24.819px] flex items-center justify-center">
        <div class="h-[24.819px] w-[20.308px] rotate-90 scale-y-[-1]">
          <img alt="Group" class="block max-w-none size-full" src={imgGroup2} />
        </div>
      </div>
    </div>
    
    <!-- Position 100 - right aligned -->
    <div class="flex flex-col items-center gap-0.5">
      <div class="h-[20.308px] w-[24.819px] flex items-center justify-center">
        <div class="h-[24.819px] w-[20.308px] rotate-90 scale-y-[-1]">
          <img alt="Group" class="block max-w-none size-full" src={imgGroup} />
        </div>
      </div>
      <div class="h-[20.308px] w-[24.819px] flex items-center justify-center">
        <div class="h-[24.819px] w-[20.308px] rotate-90 scale-y-[-1]">
          <img alt="Group" class="block max-w-none size-full" src={imgGroup2} />
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  /* Pixelated rendering for images */
  img {
    image-rendering: pixelated;
    image-rendering: -moz-crisp-edges;
    image-rendering: crisp-edges;
  }
</style>
