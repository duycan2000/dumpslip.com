// State facts for Maryland and Arizona, researched 2026-12-15 from official pages (see sources). Written in our own words.
export const FACTS = {
 "MD": {
  "state": "Maryland",
  "checked": "2026-12-15",
  "regulator": {
   "name": "Maryland Department of the Environment (MDE), Land and Materials Administration, Solid Waste Program",
   "url": "https://mde.maryland.gov/programs/land/SolidWaste/Pages/index.aspx"
  },
  "types": [
   {
    "code": "municipal-landfill",
    "label": "Municipal Landfill",
    "short": "Landfill for general community trash",
    "takes": "Most household, business and community trash, except items barred by state rules or the site permit",
    "what": "A landfill with an MDE Refuse Disposal Permit that is built to take the ordinary mix of waste a community produces. Some items are still refused, either by state rule or by the terms of the site's own permit.",
    "cite": "COMAR 26.04.07.02B(18)",
    "url": "https://regs.maryland.gov/us/md/exec/comar/26.04.07.02"
   },
   {
    "code": "rubble-landfill",
    "label": "Rubble Landfill",
    "short": "Landfill for construction and demolition debris",
    "takes": "Land clearing debris, demolition and construction debris, appliances with refrigerant removed, and asbestos under special handling rules",
    "what": "A permitted landfill limited to rubble, meaning construction and demolition debris and land clearing debris. It may not take regular household or commercial trash, paint, solvents, tar, adhesives or treated wood preservatives, and it may not bury scrap tires.",
    "cite": "COMAR 26.04.07.13",
    "url": "https://regs.maryland.gov/us/md/exec/comar/26.04.07.13"
   },
   {
    "code": "transfer-station",
    "label": "Transfer Station",
    "short": "Site where trash is moved to bigger trucks",
    "takes": "Solid waste brought in by collection trucks or the public, for shipment to a landfill or other permitted site",
    "what": "A place where waste is unloaded from one collection vehicle and loaded into another vehicle or container. The waste is then hauled to a landfill, incinerator or other permitted facility. Nothing is buried on site.",
    "cite": "COMAR 26.04.07.02B(32)",
    "url": "https://regs.maryland.gov/us/md/exec/comar/26.04.07.02"
   },
   {
    "code": "processing-facility",
    "label": "Processing Facility",
    "short": "Site that sorts, shreds or compacts waste",
    "takes": "Solid waste that is sorted, crushed, shredded or otherwise changed before it moves on",
    "what": "A facility with equipment or structures that change the volume or the physical or chemical makeup of solid waste. Examples include sorting lines, shredders and balers. The output goes on to recycling markets or final disposal.",
    "cite": "COMAR 26.04.07.02B(23)",
    "url": "https://regs.maryland.gov/us/md/exec/comar/26.04.07.02"
   },
   {
    "code": "processing-transfer",
    "label": "Processing Facility and Transfer Station",
    "short": "Combined sorting and transfer site",
    "takes": "Solid waste that is both processed and reloaded for shipment",
    "what": "A single site that does both jobs: it processes waste, such as sorting or compacting it, and it also reloads waste for hauling to a landfill or other permitted facility. Each function matches the state definitions of a processing facility and a transfer station.",
    "cite": "COMAR 26.04.07.02B(23) and B(32)",
    "url": "https://regs.maryland.gov/us/md/exec/comar/26.04.07.02"
   }
  ],
  "banned": [
   {
    "item": "Scrap tires",
    "rule": "Scrap tires may not be put in a landfill (ban in force since January 1, 1994). They must go through a licensed scrap tire hauler or to an approved facility. The state can grant a waiver only if recycling capacity is lacking.",
    "cite": "Md. Code, Environment § 9-228(f); COMAR 26.04.08.03D(2)",
    "url": "https://mgaleg.maryland.gov/2026RS/Statute_Web/gen/9-228.pdf"
   },
   {
    "item": "Separately collected yard waste (truckloads)",
    "rule": "A refuse disposal system may not accept truckloads of separately collected yard waste for final disposal unless it arranges for that yard waste to be recycled, for example composted or mulched.",
    "cite": "Md. Code, Environment § 9-1723",
    "url": "https://mgaleg.maryland.gov/2026RS/Statute_Web/gen/9-1723.pdf"
   },
   {
    "item": "Separately collected food waste (loads)",
    "rule": "A refuse disposal system may not accept loads of separately collected food waste for final disposal unless it provides for organics recycling. A load that a recycling site rejects as contaminated may be disposed of.",
    "cite": "Md. Code, Environment § 9-1723",
    "url": "https://mgaleg.maryland.gov/2026RS/Statute_Web/gen/9-1723.pdf"
   },
   {
    "item": "Mercuric oxide batteries",
    "rule": "Since July 1, 1994, mercuric oxide batteries may only be disposed of in a way MDE approves, and makers must provide for their collection and recycling.",
    "cite": "Md. Code, Environment § 6-901(a)",
    "url": "https://law.justia.com/codes/maryland/2018/environment/title-6/subtitle-9/part-i/section-6-901/"
   }
  ],
  "loadCover": {
   "summary": "On any Maryland highway, a loaded vehicle must be built or loaded so nothing drops, sifts, leaks or blows out, and the load and any cover must be tied down so they cannot come loose. If dirt or debris falls onto the road, the vehicle owner must clean it up within a reasonable time.",
   "cite": "Md. Code, Transportation § 24-106",
   "url": "https://mgaleg.maryland.gov/2026RS/Statute_Web/gtr/24-106.pdf"
  },
  "elsewhere": [
   {
    "item": "Paint, chemicals and other household hazardous waste",
    "text": "Every county runs its own household hazardous waste program, some year-round and some only on event days. MDE keeps a chart of county programs with links and contacts. State law does not regulate household chemicals as hazardous waste, but MDE asks residents to use these programs instead of the trash.",
    "url": "https://mde.maryland.gov/programs/land/recyclingandoperationsprogram/pages/hhw.aspx"
   },
   {
    "item": "Used motor oil and antifreeze",
    "text": "The Maryland Environmental Service runs free public used oil collection sites for do-it-yourself oil changers, and some also take antifreeze. Its website has a locator for the nearest site.",
    "url": "https://menv.com/service/used-oil-antifreeze-recycling/"
   },
   {
    "item": "Car batteries (lead-acid)",
    "text": "Several county household hazardous waste programs take lead-acid batteries, some year-round. Check your county's row in MDE's household hazardous waste chart for current drop-off options.",
    "url": "https://mde.maryland.gov/programs/land/recyclingandoperationsprogram/pages/hhw.aspx"
   },
   {
    "item": "Tires",
    "text": "Tires cannot go in a Maryland landfill. MDE's Scrap Tire Program publishes a list of licensed scrap tire recycling facilities and haulers, and buyers pay a $1.00 fee on each new tire to fund cleanup of illegal tire piles.",
    "url": "https://mde.maryland.gov/programs/LAND/RecyclingandOperationsprogram/Pages/scraptire.aspx"
   },
   {
    "item": "Computers and TVs",
    "text": "Under Maryland's eCycling program, electronics makers must register with MDE, and many offer free take-back. Residents can also use county electronics drop-off programs or retailer take-back. MDE's eCycling page links to each county program.",
    "url": "https://mde.maryland.gov/programs/land/WasteManagement/Pages/eCycling.aspx"
   }
  ],
  "timeZone": {
   "tz": "America/New_York",
   "note": "Maryland uses Eastern Time and observes daylight saving time."
  },
  "hhwLookup": {
   "name": "MDE: Local Household Hazardous Materials (HHW) Collection Programs (county chart)",
   "url": "https://mde.maryland.gov/programs/land/recyclingandoperationsprogram/pages/hhw.aspx"
  },
  "sources": [
   [
    "MDE Solid Waste Management in Maryland",
    "https://mde.maryland.gov/programs/land/SolidWaste/Pages/index.aspx"
   ],
   [
    "COMAR 26.04.07.02 Definitions",
    "https://regs.maryland.gov/us/md/exec/comar/26.04.07.02"
   ],
   [
    "COMAR 26.04.07.13 Sanitary Landfills, Rubble Landfills, General",
    "https://regs.maryland.gov/us/md/exec/comar/26.04.07.13"
   ],
   [
    "COMAR 26.04.08.03 Scrap tires, prohibited acts",
    "https://regs.maryland.gov/us/md/exec/comar/26.04.08.03"
   ],
   [
    "Md. Code Environment § 9-228",
    "https://mgaleg.maryland.gov/2026RS/Statute_Web/gen/9-228.pdf"
   ],
   [
    "Md. Code Environment § 9-1723",
    "https://mgaleg.maryland.gov/2026RS/Statute_Web/gen/9-1723.pdf"
   ],
   [
    "Md. Code Environment § 9-1724",
    "https://mgaleg.maryland.gov/2026RS/Statute_Web/gen/9-1724.pdf"
   ],
   [
    "Md. Code Environment § 6-901 (Justia)",
    "https://law.justia.com/codes/maryland/2018/environment/title-6/subtitle-9/part-i/section-6-901/"
   ],
   [
    "Md. Code Transportation § 24-106",
    "https://mgaleg.maryland.gov/2026RS/Statute_Web/gtr/24-106.pdf"
   ],
   [
    "MDE Household Hazardous Waste",
    "https://mde.maryland.gov/programs/land/recyclingandoperationsprogram/pages/hhw.aspx"
   ],
   [
    "MDE Waste Diversion FAQ",
    "https://mde.maryland.gov/programs/LAND/RecyclingandOperationsprogram/Pages/faqs.aspx"
   ],
   [
    "MDE Scrap Tire Program",
    "https://mde.maryland.gov/programs/LAND/RecyclingandOperationsprogram/Pages/scraptire.aspx"
   ],
   [
    "MDE Used Oil Program",
    "https://mde.maryland.gov/programs/LAND/OilControl/Pages/UsedOilProgram.aspx"
   ],
   [
    "Maryland Environmental Service: Used Oil and Antifreeze Recycling",
    "https://menv.com/service/used-oil-antifreeze-recycling/"
   ],
   [
    "MDE eCycling",
    "https://mde.maryland.gov/programs/land/WasteManagement/Pages/eCycling.aspx"
   ]
  ]
 },
 "AZ": {
  "state": "Arizona",
  "checked": "2026-12-15",
  "regulator": {
   "name": "Arizona Department of Environmental Quality (ADEQ), Waste Programs Division, Solid Waste Section",
   "url": "https://azdeq.gov/SolidWaste"
  },
  "types": [
   {
    "code": "LDF",
    "label": "Municipal Solid Waste Landfill",
    "short": "Landfill for household trash",
    "takes": "Household trash, household hazardous waste and waste from very small business generators",
    "what": "A landfill that accepts household waste, and may also take household hazardous waste and waste from very small quantity generators. It must hold an ADEQ-approved Solid Waste Facility Plan and meet the federal landfill standards in 40 CFR Part 258. Construction and demolition landfills are a separate, non-municipal category.",
    "cite": "A.R.S. § 49-701(33); ADEQ Landfills page",
    "url": "https://azdeq.gov/landfills"
   },
   {
    "code": "TS",
    "label": "Solid Waste Transfer Station",
    "short": "Site where trash is reloaded for hauling",
    "takes": "Trash from collection trucks and, where the operator allows, the public",
    "what": "A site that rehandles or holds solid waste brought in from elsewhere for up to 90 days, mainly so it can be shipped on to a landfill or other facility. ADEQ sorts transfer facilities into two tiers based on how much waste they handle each day.",
    "cite": "A.R.S. § 49-701(51)",
    "url": "https://azdeq.gov/node/5622"
   }
  ],
  "banned": [
   {
    "item": "Lead-acid batteries (car batteries)",
    "rule": "Lead-acid batteries may not be put in a landfill or burned, and landfill operators may not knowingly accept them. Residents must take them to a battery retailer or wholesaler, a permitted smelter, or a registered collection or recycling facility.",
    "cite": "A.R.S. § 44-1322",
    "url": "https://www.azleg.gov/ars/44/01322.htm"
   },
   {
    "item": "Waste tires",
    "rule": "Waste tires may not be put in landfills or burned. Limited exceptions exist: shredded tires may be used as daily cover or placed in a tire monofill, and ADEQ may approve whole tires only in specific placements under a facility plan.",
    "cite": "A.R.S. § 44-1304",
    "url": "https://azleg.gov/ars/44/01304.htm"
   },
   {
    "item": "Used motor oil",
    "rule": "Used oil may not be dumped on the ground, poured into sewers or waters, burned outside authorized facilities, or spread as a dust suppressant or weed killer. Land disposal is allowed only at a landfill that meets the federal rules and holds an approved facility plan.",
    "cite": "A.R.S. § 49-803",
    "url": "https://azleg.gov/ars/49/00803.htm"
   }
  ],
  "loadCover": {
   "summary": "Before driving on an Arizona road, a vehicle must be built or loaded so nothing falls, sifts, leaks or escapes, and the load and any cover must be fastened so they cannot come loose. Civil penalties range up to $250 for a first violation with no damage, up to $350 for a repeat within 60 months, up to $500 if a crash causes serious injury, and up to $1,000 if a crash causes a death.",
   "cite": "A.R.S. § 28-1098",
   "url": "https://www.azleg.gov/ars/28/01098.htm"
  },
  "elsewhere": [
   {
    "item": "Paint, chemicals and other household hazardous waste",
    "text": "ADEQ does not collect household hazardous waste itself. Cities, towns and counties run drop-off days or permanent collection, often at approved transfer stations, and some retailers take certain items. Contact your local solid waste agency for dates.",
    "url": "https://azdeq.gov/node/5624"
   },
   {
    "item": "Used motor oil",
    "text": "Do-it-yourself oil changers can bring used oil to a DIY collection center, typically an auto parts store or service station. These sites often cap the amount, for example at 5 gallons, and ADEQ does not keep a list of them.",
    "url": "https://azdeq.gov/node/5658"
   },
   {
    "item": "Car batteries (lead-acid)",
    "text": "State law bars car batteries from landfills. Take them to a battery retailer, a registered battery collection or recycling site, or a local household hazardous waste event.",
    "url": "https://azdeq.gov/node/5211"
   },
   {
    "item": "Tires",
    "text": "Each Arizona county has a designated waste tire collection site for its residents, and these sites may take a limited number of tires per resident each year at no charge. ADEQ lists the site for each county.",
    "url": "https://azdeq.gov/wtcs"
   },
   {
    "item": "Computers and TVs",
    "text": "Arizona has no state e-waste take-back or landfill ban law found on ADEQ's pages. ADEQ urges residents to use community e-waste events or an R2 or e-Stewards certified recycler.",
    "url": "https://azdeq.gov/node/1198"
   }
  ],
  "timeZone": {
   "tz": "America/Phoenix",
   "note": "Arizona stays on Mountain Standard Time all year and does not observe daylight saving time. The Navajo Nation in northeastern Arizona is the exception and does observe it.",
   "cite": "A.R.S. § 1-242; Pima County Public Library",
   "url": "https://www.azleg.gov/ars/1/00242.htm",
   "url2": "https://www.library.pima.gov/content/daylight-saving-time-tucson-and-arizona/"
  },
  "hhwLookup": {
   "name": "ADEQ Household Hazardous Waste (HHW) page (no county list; points to local agencies, transfer station list and recycling locators)",
   "url": "https://azdeq.gov/node/5624"
  },
  "sources": [
   [
    "ADEQ Solid Waste Section",
    "https://azdeq.gov/SolidWaste"
   ],
   [
    "ADEQ Solid Waste: Landfills",
    "https://azdeq.gov/landfills"
   ],
   [
    "ADEQ Waste Transfer Stations",
    "https://azdeq.gov/node/5622"
   ],
   [
    "ADEQ Solid Waste Transfer Facility Rulemaking FAQ",
    "https://azdeq.gov/rulemaking/swtf-rulemaking-faq"
   ],
   [
    "A.R.S. § 49-701 Definitions",
    "https://www.azleg.gov/ars/49/00701.htm"
   ],
   [
    "A.R.S. § 49-762.02 Facilities subject to best management practices",
    "https://www.azleg.gov/ars/49/00762-02.htm"
   ],
   [
    "A.R.S. § 49-762.05 Self-certification procedures",
    "https://www.azleg.gov/ars/49/00762-05.htm"
   ],
   [
    "A.R.S. § 44-1322 Disposal of lead acid batteries",
    "https://www.azleg.gov/ars/44/01322.htm"
   ],
   [
    "Laws 2026, Chapter 209 (HB 2986)",
    "https://www.azleg.gov/legtext/57leg/2R/laws/0209.htm"
   ],
   [
    "A.R.S. § 44-1304 Disposal of waste tires",
    "https://azleg.gov/ars/44/01304.htm"
   ],
   [
    "A.R.S. § 49-803 Used oil prohibited practices",
    "https://azleg.gov/ars/49/00803.htm"
   ],
   [
    "A.R.S. § 28-1098 Vehicle loads",
    "https://www.azleg.gov/ars/28/01098.htm"
   ],
   [
    "ADEQ Household Hazardous Waste",
    "https://azdeq.gov/node/5624"
   ],
   [
    "ADEQ Used Oil",
    "https://azdeq.gov/node/326"
   ],
   [
    "ADEQ Where Can I Take My Used Oil?",
    "https://azdeq.gov/node/5658"
   ],
   [
    "ADEQ Lead-Acid Batteries",
    "https://azdeq.gov/node/5211"
   ],
   [
    "ADEQ Waste/Used Tire Facilities",
    "https://azdeq.gov/node/1219"
   ],
   [
    "ADEQ Waste Tire Collection Site by County",
    "https://azdeq.gov/wtcs"
   ],
   [
    "ADEQ E-Waste Recycling",
    "https://azdeq.gov/node/1198"
   ],
   [
    "ADEQ Common Violations",
    "https://azdeq.gov/node/6674"
   ],
   [
    "A.R.S. § 1-242 Standard time",
    "https://www.azleg.gov/ars/1/00242.htm"
   ],
   [
    "Pima County Public Library: Daylight Saving Time, Tucson and Arizona",
    "https://www.library.pima.gov/content/daylight-saving-time-tucson-and-arizona/"
   ]
  ],
  "transferTiers": [
   {
    "code": "TS-BMP",
    "label": "Best management practices (BMP) transfer facility",
    "what": "A transfer facility handling 180 cubic yards of waste per day or less. It follows state best management practices and files a facility notice with ADEQ (at least 30 days before opening if new), with no registration or annual fee.",
    "cite": "A.R.S. § 49-762.02(1); A.R.S. § 49-762.07",
    "url": "https://www.azleg.gov/ars/49/00762-02.htm"
   },
   {
    "code": "TS-SC",
    "label": "Self-certified transfer facility",
    "what": "A transfer facility handling more than 180 cubic yards per day. It must register with ADEQ through self-certification before construction, certify in writing that its submitted plans are accurate, and pay initial and annual fees.",
    "cite": "A.R.S. § 49-762.05; ADEQ Waste Transfer Stations page",
    "url": "https://azdeq.gov/node/5622"
   }
  ]
 }
};
