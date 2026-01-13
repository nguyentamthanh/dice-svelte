<script lang="ts">
  let x = 10;
</script>

<!-- Main container -->
<div
  class="relative w-[1079px] h-[112px] shadow-[0px_4px_4px_rgba(0,0,0,0.25)]"
>
  <!-- Background layers -->
  <div class="absolute w-[1079px] h-[71px] left-0 top-5 bg-[#09060d]"></div>
  <div
    class="absolute w-20 h-[1069px] left-[1074px] top-4 bg-[#09060d] rotate-90 origin-top-left"
  ></div>
  <div
    class="absolute w-[1064px] h-[65px] left-[10px] top-[21px] bg-[#8d51f4]"
  ></div>
  <div
    class="absolute w-[1069px] h-[65px] left-[5px] top-[26px] bg-[#4710a4]"
  ></div>
  <div
    class="absolute w-[1059px] h-[60px] left-[10px] top-[26px] bg-[#151633]"
  ></div>

  <!-- Shadow bars (Bóng) -->
  <div
    class="absolute w-[541px] left-8 top-[54px] bg-black overflow-hidden border-l-2 border-t-2 border-black flex flex-col justify-end items-end gap-[10px] inline-flex"
  >
    <div
      class="w-[1032px] h-[14px] bg-black border-r-2 border-b-2 border-black"
    ></div>
  </div>
  <div
    class="absolute w-[541px] left-[511px] top-[54px] bg-black overflow-hidden border-l-2 border-t-2 border-black flex flex-col justify-end items-end gap-[10px] inline-flex"
  >
    <div
      class="w-[1032px] h-[14px] bg-black border-r-2 border-b-2 border-black"
    ></div>
  </div>

  <!-- Main slider bars (Thanh chính) -->
  <div
    class="absolute w-[747px] left-[30px] top-[51px] bg-[#ffab0f] overflow-hidden border-l-2 border-t-2 border-[#fff20f] flex flex-col justify-end items-end gap-[10px] inline-flex"
  >
    <div
      class="w-[1032px] h-[14px] bg-[#ffab0f] border-r-2 border-b-2 border-[#d97f00]"
    ></div>
  </div>
  <div
    class="absolute w-[272px] left-[777px] top-[51px] bg-[#01e683] overflow-hidden border-l-2 border-t-2 border-[#35ffa7] flex flex-col justify-end items-end gap-[10px] inline-flex"
  >
    <div
      class="w-[1032px] h-[14px] bg-[#01e683] border-r-2 border-b-2 border-[#008f51]"
    ></div>
  </div>

  <!-- 3D Icon -->
  <div
    class="absolute w-[39px] h-[51px] left-[760px] top-[30px] overflow-hidden"
  >
    <div class="absolute w-[39px] h-[51px] left-0 top-0 bg-[#020328]"></div>
    <div class="absolute w-[30px] h-[42px] left-[3px] top-[3px] bg-white"></div>
  </div>

  <!-- Icons container (frame-12) -->
  <div
    class="absolute w-[1059px] left-[10px] top-[90px] flex justify-between items-center inline-flex"
  ></div>

  <!-- Vertical dividers (frame-13) -->
  <div
    class="absolute w-[1041px] left-5 top-0 flex justify-between items-center inline-flex"
  >
    <div class="w-px h-3 bg-[#4d51b4]"></div>
    <div class="w-px h-3 bg-[#4d51b4]"></div>
    <div class="w-px h-3 bg-[#4d51b4]"></div>
    <div class="w-px h-3 bg-[#4d51b4]"></div>
  </div>
</div>
