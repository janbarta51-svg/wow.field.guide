const NOTABLE_LOOT = [
  {name:'Ragefire Chasm',range:'13-18',loot:[
    [14150,'Robe of Evocation'],[14145,'Cursed Felblade'],[14151,'Chanting Blade']
  ]},
  {name:'Wailing Caverns',range:'15-25',loot:[
    [6446,'Snakeskin Bag'],[5423,"Boahn's Fang"],[6469,'Venomstrike'],[6463,'Deep Fathom Ring']
  ]},
  {name:'The Deadmines',range:'18-23',loot:[
    [7230,"Smite's Mighty Hammer"],[5198,"Cookie's Stirring Rod"],[5201,'Emberstone Staff'],[5191,'Cruel Barb'],[1156,'Lavishly Jeweled Ring']
  ]},
  {name:'Shadowfang Keep',range:'22-30',loot:[
    [6323,"Baron's Scepter"],[6321,"Silverlaine's Family Seal"],[6320,"Commander's Crest"],[6220,'Meteor Shard'],[3748,'Feline Mantle']
  ]},
  {name:'The Stockade',range:'22-30',loot:[
    [2280,"Kam's Walking Stick"],[2942,'Iron Knuckles'],[2941,'Prison Shank'],[1076,'Defias Renegade Ring']
  ]},
  {name:'Blackfathom Deeps',range:'24-32',loot:[
    [6907,'Tortoise Armor'],[3078,'Naga Heartpiercer'],[6905,'Reef Axe'],[1155,'Rod of the Sleepwalker'],[6909,'Strike of the Hydra']
  ]},
  {name:'Gnomeregan',range:'29-38',loot:[
    [9452,'Hydrocane'],[9453,'Toxic Revenger'],[9446,'Electrocutioner Leg'],[9449,'Manual Crowd Pummeler'],[9492,'Electromagnetic Gigaflux Reactivator']
  ]},
  {name:'Razorfen Kraul',range:'30-40',loot:[
    [6691,'Swinetusk Shank'],[6687,'Corpsemaker'],[6686,'Tusken Helm'],[6694,'Heart of Agamaggan'],[6693,"Agamaggan's Clutch"]
  ]},
  {name:'Scarlet Monastery',range:'26-45',subrange:'GY 26-36 • Library 29-39 • Armory 32-42 • Cathedral 35-45',loot:[
    [7682,'Torturing Poker'],[7713,'Illusionary Rod'],[7717,'Ravager'],[7723,"Mograine's Might"],[7720,"Whitemane's Chapeau"]
  ]},
  {name:'Razorfen Downs',range:'40-50',loot:[
    [10777,'Arachnid Gloves'],[10766,'Plaguerot Sprig'],[10769,'Glowing Eye of Mordresh'],[10772,"Glutton's Cleaver"],[10762,'Robes of the Lich'],[10761,'Coldrage Dagger'],[10763,'Icemetal Barbute']
  ]},
  {name:'Uldaman',range:'42-52',loot:[
    [9408,'Ironshod Bludgeon'],[9412,"Galgann's Fireblaster"],[9416,"Grimlok's Charge"],[9410,'Cragfists'],[9413,'The Rockpounder'],[11118,'Archaedic Stone']
  ]},
  {name:"Zul'Farrak",range:'44-54',loot:[
    [18082,"Zum'rah's Vexing Cane"],[9470,'Bad Mojo Mask'],[9474,'Jinxed Hoodoo Kilt'],[9469,"Gahz'rilla Scale Armor"],[9379,"Sang'thraze the Deflector"],[11086,"Jang'thraze the Protector"],[9372,"Sul'thraze the Lasher"]
  ]},
  {name:'Maraudon',range:'46-55',loot:[
    [17780,'Blade of Eternal Darkness'],[17752,"Satyr's Lash"],[17745,'Noxious Shooter'],[17744,'Heart of Noxxion'],[17738,'Claw of Celebras'],[17718,"Gizlock's Hypertech Buckler"],[17943,'Fist of Stone'],[17766,"Princess Theradras' Scepter"],[17711,'Elemental Rockridge Leggings']
  ]},
  {name:"Temple of Atal'Hakkar",range:'50-60',loot:[
    [12462,'Embrace of the Wind Serpent'],[10847,"Dragon's Call"],[10797,'Firebreather'],[10844,'Spire of Hakkar'],[10803,'Blade of the Wretched'],[10845,"Warrior's Embrace"],[10835,'Crest of Supremacy']
  ]},
  {name:'Blackrock Depths',range:'52-60',loot:[
    [11808,'Circle of Flame'],[11684,'Ironfoe'],[11750,'Kindling Stave'],[11816,"Angerforge's Battle Axe"],[11817,"Lord General's Sword"],[11815,'Hand of Justice'],[11930,"The Emperor's New Cape"],[11932,'Guiding Stave of Wisdom']
  ]},
  {name:'Lower Blackrock Spire',range:'55-60',loot:[
    [13143,'Mark of the Dragon Lord'],[13167,'Fist of Omokk'],[13168,'Plate of the Shaman King'],[12653,'Riphook'],[13255,'Trueaim Gauntlets'],[13177,'Talisman of Evasion'],[13213,"Smolderweb's Eye"],[13178,'Rosewine Circle'],[13253,'Hands of Power'],[13205,'Rhombeard Protector'],[13161,'Trindlehaven Staff']
  ]},
  {name:'Upper Blackrock Spire',range:'55-60',loot:[
    [12590,'Felstriker'],[12592,'Blackblade of Shahram'],[12927,'Truestrike Shoulders'],[12930,'Briarwood Reed'],[12583,'Blackhand Doomsaw'],[12940,"Dal'Rend's Sacred Charge"],[12939,"Dal'Rend's Tribal Guardian"],[12709,"Pip's Skinner"],[12602,'Draconian Deflector']
  ]},
  {name:'Dire Maul',range:'55-60',groups:[
    {label:'East Wing',loot:[[18311,"Quel'dorai Channeling Rod"],[18317,'Tempest Talisman'],[18308,'Clever Hat'],[18313,'Helm of Awareness'],[18310,'Fiendish Machete'],[18314,'Ring of Demonic Guile'],[18315,'Ring of Demonic Potency']]},
    {label:'West Wing',loot:[[18352,'Petrified Bark Shield'],[18371,'Mindtap Talisman'],[18383,'Force Imbued Gauntlets'],[18372,'Blade of the New Moon'],[18370,'Vigilance Charm'],[18376,'Timeworn Mace'],[18378,'Silvermoon Leggings']]},
    {label:'North Wing',loot:[[18460,'Unsophisticated Hand Cannon'],[18462,'Jagged Bone Fist'],[18464,'Gordok Nose Ring'],[18425,"Kreeg's Mug"],[18502,'Monstrous Glaive'],[18503,"Kromcrush's Chestplate"],[18484,"Cho'Rush's Blade"],[18485,"Observer's Shield"],[18520,'Barbarous Blade'],[18526,'Crown of the Ogre King'],[18524,'Leggings of Destruction']]},
    {label:'Tribute Chest',loot:[[18499,'Barrier Shield'],[18534,'Rod of the Ogre Magi'],[18531,'Unyielding Maul'],[18532,'Mindsurge Robe'],[18480,'Scarab Plate Helm'],[18537,'Counterattack Lodestone']]}
  ]},
  {name:'Scholomance',range:'58-60',loot:[
    [13314,"Alanna's Embrace"],[13937,"Headmaster's Charge"],[14024,'Frightalon'],[14541,'Barovian Family Sword'],[22394,'Staff of Metanoia'],[13952,'Iceblade Hacker'],[18696,'Intricately Runed Shield'],[18694,'Shadowy Mail Greaves'],[18680,'Ancient Bone Bow'],[18682,'Ghoul Skin Leggings'],[23201,'Libram of Divinity'],[23200,'Totem of Sustaining']
  ]},
  {name:'Stratholme',range:'58-60',groups:[
    {label:'Living Side',loot:[[13353,'Book of the Dead'],[13379,'Piccolo of the Flaming Fire'],[13408,'Soul Breaker'],[13404,'Mask of the Unforgiven'],[13401,'The Cruel Hand of Timmy'],[22406,'Redemption'],[22403,'Nacreous Shell Necklace'],[13385,'Tome of Knowledge'],[18717,'Hammer of the Grand Crusader'],[18718,"Grand Crusader's Helm"]]},
    {label:'Undead Side',loot:[[13335,"Deathcharger's Reins"],[13505,'Runeblade of Baron Rivendare'],[18730,'Shadowy Laced Handwraps'],[18728,'Anastari Heirloom'],[13397,'Stoneskin Gargoyle Cape'],[13529,"Husk of Nerub'enkan"],[18739,'Chitinous Plate Legguards'],[13524,'Skull of Burning Shadows'],[18725,'Peacemaker'],[23198,'Idol of Brutality'],[18723,'Animated Chain Necklace'],[13515,"Ramstein's Lightning Bolts"],[13361,'Skullforge Reaver'],[22410,'Gauntlets of Deftness'],[22408,"Ritssyn's Wand of Bad Mojo"]]}
  ]}
];
