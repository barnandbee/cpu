# key, name, maker, year, aka, fact, specs, socket, after
D=[]
def c(key,name,maker,year,aka,fact,specs,socket,after): D.append(dict(key=key,name=name,maker=maker,year=year,aka=aka,fact=fact,specs=specs,socket=socket,after=after))
I,A='Intel','AMD'
c('dx2','i486 DX2-66',I,1992,'80486 486dx2','Part of the first family from its maker to run the inside of a PC processor at twice the speed of the motherboard around it.',
 '66 MHz on a 33 MHz bus, 8 KB of cache, 1.2 million transistors, 5 V','168-pin PGA, for Socket 1, 2 or 3','Clock doubling meant a faster chip without a faster, dearer motherboard. Every PC processor since has used a multiplier.')
c('am386','Am386 DX-40',A,1991,'386dx 80386','Finished long before it went on sale. A legal fight over whether an old licence between two rivals covered this generation held it back.',
 '40 MHz, 32-bit, no cache on the chip, no maths unit, about 275,000 transistors','132-pin PGA, the same footprint as an Intel 386DX','AMD sold it 7 MHz faster than the quickest desktop 386 Intel offered.')
c('5x86','Am5x86-P75',A,1995,'x5-133 486','The name claims one generation but the design belongs to the one before. It gets its speed by multiplying the bus by four.',
 '133 MHz on a 33 MHz bus, 16 KB of cache, 0.35 micron, 3.45 V','Socket 3','Inside, it is a 486. The P75 label meant AMD rated it level with a 75 MHz Pentium.')
c('p60','Pentium 60',I,1993,'p5 80501','Early copies could get a division wrong in the later decimal places. Replacing the affected chips led its maker to take a $475 million charge.',
 '60 MHz, 16 KB of cache, 3.1 million transistors, 0.8 micron, runs at 5 V','Socket 4','The division flaw is known as the FDIV bug. Socket 4 was dropped after the 60 and 66 MHz models.')
c('p133','Pentium 133',I,1995,'p54c p54cs 80502','When Half-Life came out in 1998, this was the minimum processor in its system requirements.',
 '133 MHz on a 66 MHz bus, 16 KB of cache, 3.3 million transistors, 0.35 micron','Socket 7','By then it was three years old, and Half-Life suggested something faster.')
c('mmx','Pentium MMX 200',I,1997,'p55c 80503','Launched with TV adverts that had dancers in shiny, brightly coloured clean-room suits.',
 '200 MHz on a 66 MHz bus, 32 KB of cache, 4.5 million transistors, 2.8 V core','Socket 7','The dancers were the BunnyPeople, and Intel sold dolls of them.')
c('ppro','Pentium Pro 200',I,1995,'p6 ppro','Thousands of these powered ASCI Red, the first supercomputer to pass one teraflop.',
 '200 MHz, 16 KB of first-level cache, and a second-level cache on its own piece of silicon inside the same package','Socket 8','It was slow at the 16-bit code in Windows 95, but its P6 design carried Intel through to the Pentium III.')
c('p2','Pentium II 300',I,1997,'p2 pii klamath deschutes sl2w8','Overclockers hunted for one production code of this model, SL2W8, because most of them would run at 450.',
 '300 MHz on a 66 MHz bus, 32 KB of first-level cache, 512 KB of second-level cache at half speed, 7.5 million transistors','Slot 1','Many SL2W8 units were built from parts good enough for the 450 MHz model.')
c('300a','Celeron 300A',I,1998,'mendocino','A budget model that owners took up by half again, just by raising the bus from 66 to 100 MHz. It then kept pace with a flagship costing far more.',
 '300 MHz on a 66 MHz bus, 128 KB of second-level cache on the chip at full speed, 19 million transistors','Slot 1 at launch, later also Socket 370','At 450 MHz its small, fast cache made up for the missing 384 KB.')
c('p3k','Pentium III 500',I,1999,'p3 piii katmai','Every one carried a serial number that software could read. Privacy groups called for a boycott.',
 '500 MHz on a 100 MHz bus, 512 KB of second-level cache at half speed, 9.5 million transistors, 0.25 micron','Slot 1','Intel dropped the serial number from later designs. SSE, which arrived at the same time, stayed.')
c('p3c','Pentium III 733',I,1999,'p3 piii coppermine','A close relative of this chip, at the same clock speed, ran the original Xbox.',
 '733 MHz on a 133 MHz bus, 256 KB of second-level cache at full speed, 28 million transistors, 0.18 micron','Slot 1 or Socket 370','The Xbox version had half the second-level cache.')
c('p3t','Pentium III-S 1.26',I,2001,'p3 piii tualatin 1266 pentium iii s','Its replacement was already on sale, yet this older design often beat it at lower clock speeds. Its family went on to inspire the laptop chips that replaced both.',
 '1.26 GHz on a 133 MHz bus, 512 KB of second-level cache at full speed, 0.13 micron, about 30 W','Socket 370, but only on newer boards','Known as Tualatin. The Pentium M, and later the Core line, grew from the same P6 roots.')
c('p4w','Pentium 4 1.5',I,2000,'p4 willamette 1.5ghz','Boxed copies were sold with 128 MB of RDRAM, because the launch motherboards took nothing cheaper.',
 '1.5 GHz, 256 KB of second-level cache, 42 million transistors, 0.18 micron, about 55 W','Socket 423','Socket 423 lasted less than a year before Socket 478 replaced it.')
c('p4n','Pentium 4 2.53',I,2002,'p4 northwood 2.53ghz','Push the voltage past about 1.7 V and it could weaken and die within months. Owners gave the problem its own name.',
 '2.53 GHz, 533 MT/s bus, 512 KB of second-level cache, 55 million transistors, 0.13 micron','Socket 478','They called it Sudden Northwood Death Syndrome, after the code name of the core.')
c('p4p','Pentium 4 640',I,2005,'p4 prescott 3.2','A few months before it arrived, its maker\'s chief executive went down on his knees on stage over a cancelled 4 GHz sibling.',
 '3.2 GHz, 1 core with 2 threads, 800 MT/s bus, 2 MB of second-level cache, 90 nm, 84 W','LGA 775','Craig Barrett was joking, but the 4 GHz Pentium 4 never shipped. The line stopped at 3.8 GHz.')
c('pd','Pentium D 930',I,2006,'presler','Two cores the quick way: two separate pieces of silicon side by side under one lid, which had to talk to each other over the motherboard\'s bus.',
 '3.0 GHz, 2 cores, 2 MB of second-level cache each, 800 MT/s bus, 65 nm, 95 W','LGA 775','Within months the Core 2 Duo did far more work at lower clock speeds.')
c('e6600','Core 2 Duo E6600',I,2006,'c2d conroe 6600','Its design has more in common with a laptop chip from a team in Israel than with the hot desktop line it replaced.',
 '2.4 GHz, 2 cores, 4 MB of shared second-level cache, 1066 MT/s bus, 65 nm, 65 W','LGA 775','It beat chips clocked more than 1 GHz higher, which finished off the Pentium 4.')
c('q6600','Core 2 Quad Q6600',I,2007,'c2q kentsfield g0','Two dual-core chips share the lid. A rival said that made it less than a true quad-core, and buyers went looking for the cooler-running G0 version.',
 '2.4 GHz, 4 cores, 8 MB of second-level cache in two halves, 1066 MT/s bus, 65 nm','LGA 775','The G0 stepping cut the rated power from 105 W to 95 W and overclocked well past 3 GHz.')
c('e8400','Core 2 Duo E8400',I,2008,'c2d wolfdale','Its transistors use hafnium. Gordon Moore called that switch the biggest change in transistor technology since the late 1960s.',
 '3.0 GHz, 2 cores, 6 MB of shared second-level cache, 1333 MT/s bus, 45 nm, 65 W','LGA 775','Plenty of games still used only two cores, so it was often a better buy than a quad.')
c('920','Core i7-920',I,2008,'nehalem bloomfield','The cheapest of three launch models, and its maker\'s first desktop generation with the memory controller on the chip. A rival had done that five years earlier.',
 '2.66 GHz, 4 cores and 8 threads, 8 MB of third-level cache, triple-channel DDR3, 45 nm, 130 W','LGA 1366','AMD had moved the memory controller onto the Athlon 64 in 2003.')
c('990x','Core i7-990X',I,2011,'gulftown extreme edition','It went on sale at $999, weeks after its own maker released a $317 chip that matched it in many games.',
 '3.46 GHz, 6 cores and 12 threads, 12 MB of third-level cache, triple-channel memory, 32 nm, 130 W','LGA 1366','The $317 chip was the Core i7-2600K. The 990X still won when all six cores had work to do.')
c('750','Core i5-750',I,2009,'lynnfield','The first desktop chip to carry a mid-range badge that its maker went on using for well over a decade.',
 '2.66 GHz rising to 3.2 GHz, 4 cores and 4 threads, 8 MB of third-level cache, dual-channel DDR3, 45 nm, 95 W','LGA 1156','There was no graphics on the chip, so it needed a graphics card.')
c('2600k','Core i7-2600K',I,2011,'sandy bridge','Weeks after launch, motherboards for it were recalled because some of their SATA ports could fail over time.',
 '3.4 GHz rising to 3.8 GHz, 4 cores and 8 threads, 8 MB of third-level cache, 32 nm, 95 W','LGA 1155','The chip itself was fine, and owners kept it for years. It often ran past 4.5 GHz.')
c('3930k','Core i7-3930K',I,2011,'sandy bridge-e','The silicon has eight cores, but two are switched off on every one sold.',
 '3.2 GHz rising to 3.8 GHz, 6 cores and 12 threads, 12 MB of third-level cache, quad-channel DDR3, 130 W','LGA 2011','The full eight-core version was sold as a Xeon.')
c('3770','Core i7-3770',I,2012,'ivy bridge','From the first processor family in mass production with transistors that stand up in three dimensions instead of lying flat.',
 '3.4 GHz rising to 3.9 GHz, 4 cores and 8 threads, 8 MB of third-level cache, 22 nm, 77 W','LGA 1155','Intel called them Tri-Gate transistors. Most of the industry calls them FinFETs.')
c('4790k','Core i7-4790K',I,2014,'devils canyon haswell','Overclockers complained about the paste under the lid, so its maker put out this refresh with a better one.',
 '4.0 GHz rising to 4.4 GHz, 4 cores and 8 threads, 8 MB of third-level cache, 22 nm, 88 W','LGA 1150','Its code name was Devil\'s Canyon.')
c('5820k','Core i7-5820K',I,2014,'haswell-e','The entry model on the first desktop platform to use DDR4. It had 28 PCIe lanes where its two siblings had 40.',
 '3.3 GHz rising to 3.6 GHz, 6 cores and 12 threads, 15 MB of third-level cache, 22 nm, 140 W','LGA 2011-3','At under $400 it was the cheap way to six Intel cores for three years.')
c('6700k','Core i7-6700K',I,2015,'skylake','People hunting for prime numbers found a calculation that could freeze it. A BIOS update fixed it in early 2016.',
 '4.0 GHz rising to 4.2 GHz, 4 cores and 8 threads, 8 MB of third-level cache, 14 nm, 91 W','LGA 1151','The trigger was Prime95 testing the exponent 14,942,209.')
c('7800x','Core i7-7800X',I,2017,'skylake-x','Part of the first desktop range from its maker to link the cores with a grid instead of a ring. Some games ran slower as a result.',
 '3.5 GHz rising to 4.0 GHz, 6 cores and 12 threads, 1 MB of second-level cache per core, quad-channel DDR4, 140 W','LGA 2066','Intel calls the grid a mesh. It came from the server chips of the same year.')
c('8400','Core i5-8400',I,2017,'coffee lake','For its first six months only expensive boards would take it, although it has the same pin count as the generation before.',
 '2.8 GHz rising to 4.0 GHz, 6 cores and 6 threads, 9 MB of third-level cache, 14 nm, 65 W','LGA 1151, on 300-series boards only','Cheaper B360 and H310 boards arrived in April 2018.')
c('8700k','Core i7-8700K',I,2017,'coffee lake','The next year its maker turned the best of these into a limited edition, to mark 40 years since the chip that started the x86 line.',
 '3.7 GHz rising to 4.7 GHz, 6 cores and 12 threads, 12 MB of third-level cache, 14 nm, 95 W','LGA 1151, on 300-series boards only','The anniversary model was the Core i7-8086K, which reached 5 GHz.')
c('9900k','Core i9-9900K',I,2018,'coffee lake refresh','At launch the retail box was a see-through blue plastic solid with twelve sides.',
 '3.6 GHz rising to 5.0 GHz, 8 cores and 16 threads, 16 MB of third-level cache, 14 nm, 95 W on paper','LGA 1151, on 300-series boards only','It was the first mainstream Core i9. The fancy box was later swapped for a plain one.')
c('12700k','Core i7-12700K',I,2021,'alder lake','Early on, switching off some of its cores could unlock instructions its maker said it didn\'t support. Later updates closed the loophole.',
 '8 fast cores and 4 small ones, 20 threads, up to 5.0 GHz, 25 MB of third-level cache, 125 W base power','LGA 1700','The hidden feature was AVX-512, which the small cores lack.')
c('14900k','Core i9-14900K',I,2023,'raptor lake refresh','Owners reported games crashing with false "out of video memory" errors. The maker traced it to excess voltage and added two years to the warranty.',
 '8 fast cores and 16 small ones, 32 threads, up to 6.0 GHz, 36 MB of third-level cache, 125 W base and 253 W turbo','LGA 1700','Intel released microcode fixes through 2024. The 13th-generation chips had the same problem.')
c('k5','AMD K5 PR166',A,1997,'k5 5k86','Its maker\'s first x86 processor designed entirely in-house, built around ideas from its own Am29000 RISC chips. It arrived late.',
 '116.7 MHz sold with a higher performance rating, 24 KB of cache, 4.3 million transistors, 0.35 micron','Socket 7','It did more per clock than a Pentium on everyday code, but AMD could not get the clock speed up.')
c('k6','AMD K6-166',A,1997,'k6 166alr','Designed by a small rival that its maker bought when its own next chip was running into trouble.',
 '166 MHz on a 66 MHz bus, 64 KB of cache, 8.8 million transistors, 0.35 micron','Socket 7','The rival was NexGen, and the design began life as its Nx686.')
c('k62','AMD K6-2 350',A,1998,'k62 chomper 3dnow','Its family was the first x86 line able to do several decimal calculations with one instruction, months before the bigger rival could. Quake II got a special patch for it.',
 '350 MHz on a 100 MHz bus, 64 KB of first-level cache, none at second level, 9.3 million transistors, 0.25 micron','Super Socket 7','The instructions were 3DNow!, made to help a weak maths unit keep up in games.')
c('k63','AMD K6-III 400',A,1999,'k63 k6-3 sharptooth','Put it in an older motherboard and the cache chips on the board became a third level.',
 '400 MHz on a 100 MHz bus, 64 KB of first-level and 256 KB of second-level cache on the chip, 21.3 million transistors','Super Socket 7','It was costly to make, and the Athlon replaced it within months.')
c('slota','Athlon 700',A,1999,'k7 slot a pluto argon','Its cartridge looks like a rival\'s and uses the same connector turned around. The bus was licensed from a maker of Alpha workstations.',
 '700 MHz, 200 MT/s bus, 128 KB of first-level cache, 512 KB of second-level cache on separate chips, 22 million transistors','Slot A','The EV6 bus came from DEC. This was the first AMD chip to take the overall speed crown from Intel.')
c('tbird','Athlon 1000',A,2000,'thunderbird k7 1ghz 1.0','In March 2000 its family reached this clock speed two days ahead of the competition.',
 '1.0 GHz, 128 KB of first-level and 256 KB of second-level cache on the chip, 37 million transistors, 0.18 micron','Socket A, also called Socket 462','The first 1 GHz Athlons were Slot A cartridges. This Thunderbird version followed in June.')
c('duron','Duron 600',A,2000,'spitfire','An oddity: its first-level cache is twice the size of its second-level cache. The name comes from the Latin for lasting.',
 '600 MHz, 200 MT/s bus, 128 KB of first-level and 64 KB of second-level cache, 25 million transistors, 0.18 micron','Socket A, also called Socket 462','It was AMD\'s answer to the Celeron and usually beat it.')
c('xp','Athlon XP 1800+',A,2001,'palomino','With this family its maker stopped selling on clock speed and printed a higher number with a plus sign.',
 '1.53 GHz, 266 MT/s bus, 128 KB of first-level and 256 KB of second-level cache, 37.5 million transistors, 0.18 micron','Socket A, also called Socket 462','AMD said the number compared it with an older Athlon. Everyone else compared it with the Pentium 4.')
c('barton','Athlon XP 2800+',A,2003,'barton','Its maker had already sold a faster-clocked chip under the same model number. This one got the number by doubling the cache.',
 '2.08 GHz, 333 MT/s bus, 128 KB of first-level and 512 KB of second-level cache, 54.3 million transistors, 0.13 micron','Socket A, also called Socket 462','This is the Barton core. The earlier Thoroughbred 2800+ ran at 2.25 GHz.')
c('a64','Athlon 64 3200+',A,2003,'clawhammer a64','On sale for more than a year and a half before Microsoft had a finished desktop Windows that used its main feature.',
 '2.0 GHz, 1 core, 1 MB of second-level cache, single-channel DDR400 controller on the chip, 0.13 micron, 89 W','Socket 754','Windows XP x64 came out in April 2005. Intel adopted AMD\'s 64-bit design too.')
c('x2','Athlon 64 X2 4200+',A,2005,'x2 manchester a64','The clocks in its two halves could drift apart, which made some games run too fast. Its maker released a small program to fix it.',
 '2.2 GHz, 2 cores, 512 KB of second-level cache each, 90 nm, 89 W','Socket 939','The program was the AMD Dual-Core Optimizer.')
c('phenom','Phenom X3 8650',A,2008,'toliman','It started life as a chip with one more core, which its maker switched off.',
 '2.3 GHz, 3 cores, 2 MB of shared third-level cache, 65 nm, 95 W','Socket AM2+','Selling quads with a dud core as three-core chips meant fewer went in the bin.')
c('1090t','Phenom II X6 1090T',A,2010,'thuban black edition','It gave desktop buyers six cores for about $300 when the only rival with six cost about $1,000.',
 '3.2 GHz rising to 3.6 GHz, 6 cores, 6 MB of third-level cache, 45 nm, 125 W','Socket AM3','It was also AMD\'s first desktop chip with an automatic turbo.')
c('8350','FX-8350',A,2012,'piledriver vishera bulldozer','Its maker paid $12.1 million to settle a court case over how many cores it really has.',
 '4.0 GHz rising to 4.2 GHz, sold as 8 cores, 8 MB of third-level cache, 32 nm, 125 W','Socket AM3+','Each pair of cores shared one floating-point unit, and that was the argument.')
c('a8','A8-7650K',A,2015,'kaveri apu','Its processor cores and its graphics can work on the same data in memory without copying it back and forth.',
 '3.3 GHz rising to 3.7 GHz, 4 cores, Radeon R7 graphics on the chip, no third-level cache, 28 nm, 95 W','Socket FM2+','AMD called this approach HSA. Little software ever used it.')
c('1800x','Ryzen 7 1800X',A,2017,'zen summit ridge','At launch its maker compared it with a rival\'s eight-core chip that cost more than twice as much.',
 '3.6 GHz rising to 4.0 GHz, 8 cores and 16 threads, 16 MB of third-level cache, 14 nm, 95 W','Socket AM4','It cost $499. The Core i7-6900K was over $1,000.')
c('1950x','Ryzen Threadripper 1950X',A,2017,'tr zen','It wasn\'t on the company\'s plan. A small group of engineers worked on the idea in their spare time.',
 '3.4 GHz rising to 4.0 GHz, 16 cores and 32 threads, 32 MB of third-level cache, quad-channel DDR4, 180 W','Socket TR4, with 4,094 contacts','It shipped in a plastic carrier frame that slides into the socket on rails.')
c('3400g','Ryzen 5 3400G',A,2019,'picasso zen+ apu','Its model number suggests the same generation as the chips launched beside it, but its cores are from the one before.',
 '3.7 GHz rising to 4.2 GHz, 4 cores and 8 threads, 4 MB of third-level cache, Radeon Vega 11 graphics, 12 nm, 65 W','Socket AM4','It uses Zen+ cores, while the rest of the desktop 3000 range moved to Zen 2.')
c('3700x','Ryzen 7 3700X',A,2019,'zen 2 matisse','Went on sale on the seventh day of the seventh month, a nod to how it was made.',
 '3.6 GHz rising to 4.4 GHz, 8 cores and 16 threads, 32 MB of third-level cache, 65 W','Socket AM4','It was made on a 7 nm process, and was among the first desktop chips with PCIe 4.0.')
c('3900x','Ryzen 9 3900X',A,2019,'zen 2 matisse','Under the lid are three pieces of silicon, and the largest of them does no computing.',
 '3.8 GHz rising to 4.6 GHz, 12 cores and 24 threads, 64 MB of third-level cache, 105 W','Socket AM4','Two small 7 nm chiplets hold the cores. The bigger 12 nm piece handles memory and connections.')
c('5600x','Ryzen 5 5600X',A,2020,'zen 3 vermeer','The cheapest chip in its launch range still cost $299, which annoyed people who had paid $199 for the non-X model before it.',
 '3.7 GHz rising to 4.6 GHz, 6 cores and 12 threads, 32 MB of third-level cache, 65 W','Socket AM4','It was the only one of the four launch chips that came with a cooler.')
c('5800x3d','Ryzen 7 5800X3D',A,2022,'zen 3 v-cache vermeer','It runs slower than the chip it is based on and is locked against normal overclocking, yet it is faster in most games.',
 '3.4 GHz rising to 4.5 GHz, 8 cores and 16 threads, 96 MB of third-level cache, 105 W','Socket AM4','The extra 64 MB of cache is a second layer of silicon stacked on top of the first.')
c('7900x','Ryzen 9 7900X',A,2022,'zen 4 raphael','Reviewers were alarmed to see it sit near 95°C under load. Its maker said that was by design.',
 '4.7 GHz rising to 5.6 GHz, 12 cores and 24 threads, 64 MB of third-level cache, 5 nm, 170 W','Socket AM5','It keeps raising its clock speed until it meets a power or temperature limit.')
c('9950x','Ryzen 9 9950X',A,2024,'zen 5 granite ridge','Its range was held back by about two weeks at the last minute. Photos of lower models with the wrong name on the lid soon turned up.',
 '4.3 GHz rising to 5.7 GHz, 16 cores and 32 threads, 64 MB of third-level cache, 4 nm, 170 W','Socket AM5','AMD blamed its package testing and never confirmed that the misprint was the reason.')
c('6x86','Cyrix 6x86 P120+','Cyrix',1996,'m1','It beat its big rival in office programs at a lower clock speed, then Quake arrived and showed up its weak maths unit.',
 '100 MHz sold with a higher performance rating, 16 KB of cache, 3 million transistors','Socket 7','Quake was written around the Pentium\'s fast floating-point unit.')
c('mii','Cyrix MII-333','Cyrix',1998,'m2 mii pr333','Released after its designer had been bought by National Semiconductor. The number on it is well above its real clock speed.',
 'About 250 MHz sold with a higher performance rating, 64 KB of cache, MMX','Socket 7 or Super Socket 7','National sold the Cyrix processor business to VIA the next year.')
c('mgx','Cyrix MediaGX','Cyrix',1997,'mediagxm','It put graphics, sound and the memory controller alongside the processor. Compaq used it to sell a home PC for under $1,000 in 1997.',
 '120 MHz at launch, later versions up to 300 MHz, 16 KB of cache, needs its own companion chip','320-pin PGA that looks like Socket 7 but will not work in it','The PC was the Compaq Presario 2100. The design lived on as the Geode.')
c('winchip','IDT WinChip C6','IDT',1997,'centaur idt c6','A small team in Texas designed it to be deliberately simple, and gave most of the space to cache.',
 '180 to 240 MHz, 64 KB of first-level cache, 5.4 million transistors, MMX','Socket 7','The team was Centaur Technology. VIA bought it in 1999.')
c('c3','VIA C3','VIA',2001,'samuel ezra nehemiah centaur','In 2018 a security researcher showed that some versions have a hidden second instruction set that could hand a program full control.',
 'Around 600 MHz to 1.4 GHz, 128 KB of first-level and 64 KB of second-level cache, often cool enough to run without a fan','Socket 370','Christopher Domas presented it at Black Hat under the title God Mode Unlocked.')
c('nx586','NexGen Nx586-P90','NexGen',1994,'nx586 p90','The company behind it had no factory, so IBM made the chips. The maths unit was an optional extra.',
 'About 84 MHz, 32 KB of cache, second-level cache controller on the chip, no floating-point unit','463-pin PGA that fits only its own maker\'s motherboards','AMD bought NexGen and turned its next design into the K6.')
c('rise','Rise mP6 266','Rise',1998,'mp6','Its maker left the PC processor market within about a year, but the design lived on for years inside industrial computers as the Vortex86.',
 '200 MHz on a 100 MHz bus, sold with a higher performance rating, 16 KB of cache, MMX','Super Socket 7','SiS bought the technology, and it later passed to DM&P.')
DEC="""Intel|i386 DX-33|80386 386
Intel|i486 SX-25|80486
Intel|i486 DX-50|80486
Intel|Pentium 150|p54c
Intel|Pentium 166|p54c
Intel|Pentium II 450|p2 pii
Intel|Celeron 266|covington
Intel|Celeron 533|mendocino
Intel|Pentium III 1000|p3 coppermine 1ghz
Intel|Pentium 4 2.0|p4 northwood
Intel|Pentium 4 3.06|p4 northwood
Intel|Celeron D 340|prescott
Intel|Pentium D 820|smithfield
Intel|Pentium Dual-Core E2160|allendale
Intel|Core 2 Extreme QX9650|yorkfield
Intel|Core 2 Quad Q9550|yorkfield
Intel|Core i3-530|clarkdale
Intel|Core i7-875K|lynnfield
Intel|Core i3-2100|sandy bridge
Intel|Core i5-3570K|ivy bridge
Intel|Pentium G3258|haswell anniversary
Intel|Core i5-4670K|haswell
Intel|Core i7-5775C|broadwell
Intel|Core i5-6600K|skylake
Intel|Core i7-7700K|kaby lake
Intel|Pentium G4560|kaby lake
Intel|Core i9-7900X|skylake-x
Intel|Core i7-9700K|coffee lake
Intel|Core i9-10900K|comet lake
Intel|Core i5-10400|comet lake
Intel|Core i9-11900K|rocket lake
Intel|Core i3-12100|alder lake
Intel|Core i3-13100|raptor lake
Intel|Core Ultra 9 285K|arrow lake
Intel|Core Ultra 5 245K|arrow lake
AMD|Am486 DX4-100|486
AMD|AMD K6 233|k6
AMD|AMD K6-2 500|k62
AMD|Athlon XP 2200+|thoroughbred
AMD|Athlon XP 3200+|barton
AMD|Sempron 2800+|
AMD|Athlon 64 FX-51|sledgehammer
AMD|Athlon 64 3800+|newcastle
AMD|Athlon 64 X2 6000+|windsor
AMD|Phenom X4 9600|agena
AMD|Phenom II X4 955|deneb
AMD|Athlon II X4 620|propus
AMD|A10-5800K|trinity apu
AMD|FX-4100|bulldozer
AMD|FX-6300|piledriver
AMD|Ryzen 5 1600|zen
AMD|Ryzen 3 2200G|zen raven ridge apu
AMD|Ryzen 7 2700X|zen+
AMD|Ryzen Threadripper 2990WX|zen+
AMD|Ryzen 5 3600|zen 2
AMD|Ryzen 9 5950X|zen 3
AMD|Ryzen 7 5700G|zen 3 apu
AMD|Ryzen 5 7600|zen 4
AMD|Ryzen 7 7800X3D|zen 4
AMD|Ryzen 7 9700X|zen 5
AMD|Ryzen 7 9800X3D|zen 5
Cyrix|Cyrix 6x86MX PR200|m2
VIA|Cyrix III 500|via samuel
IDT|IDT WinChip 2 240|centaur"""
DEC=[dict(zip(('maker','name','aka'),l.split('|'))) for l in DEC.splitlines()]
if __name__=='__main__':
    print(len(D),len(DEC)); n=[x['name'] for x in D+DEC]; assert len(n)==len(set(n))
    for x in D:
        if len(x['fact'])>185: print(len(x['fact']),x['key'])
