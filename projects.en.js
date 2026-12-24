/* Écrit par tests/projets_en.mjs depuis projects.js et tests/textes.en.json : ne pas modifier à la main. */
window.PROJECTS = [
 {
  "id": "veto",
  "summary": "Five AI agents make my videos. I keep three decisions.",
  "title": "Veto",
  "kind": "Web tool, AI agents",
  "role": "Product design · Identity · Prototype",
  "year": "Dec 2026",
  "tools": "Claude Code, Blender, HTML, CSS, JavaScript",
  "link": "/proto/veto/",
  "linkLabel": "Try the prototype",
  "video": {
   "src": "demo.mp4",
   "poster": "demo-poster.webp",
   "w": 1440,
   "h": 810,
   "caption": "One episode from start to finish, in one minute",
   "desc": "The video follows one episode in the prototype. The Scout looks for ideas, Virality scores them, and the Reviewer rejects one. I tick three ideas and click Yes. The Writer writes the script, the Reviewer sends it back because the ending is easy to guess, then the new version passes and I approve it. The Producer makes the 62 shots and the Reviewer flags three. I keep two, ask for one to be redone, and start the video. At the end the video is ready, and I am the one who publishes it."
  },
  "proto": true,
  "cover": {
   "w": 1616,
   "tint": "#ffd21a",
   "card": true
  },
  "hero": {
   "src": "accueil",
   "w": 2880,
   "h": 1620,
   "widths": [
    1440,
    2880
   ],
   "alt": "Veto poster on a yellow background: the black logo, the screen “Your video is ready to publish” with a frame from the finished video and what each agent did, and on the right a tall stack of coloured pieces."
  },
  "pitch": "Five AI agents help me make my YouTube videos. They find ideas, estimate which ones could work, write the script, make the images and edit the video. Veto is where I see them work, and where I make the three decisions that matter.",
  "facts": [
   [
    "Context",
    "Personal project"
   ],
   [
    "Status",
    "Agent team in use, interface as a prototype"
   ],
   [
    "Role",
    "Agent system, identity, interface, prototype"
   ],
   [
    "Starting point",
    "GinzBlox, my YouTube channel"
   ]
  ],
  "story": true,
  "gallery": [
   {
    "brief": [
     [
      "The problem",
      "My five agents talked to me in one long conversation. I could no longer tell who was working, or what they needed from me."
     ],
     [
      "My decision",
      "Ask me for only three answers per video. An agent checks everything else before it reaches me."
     ],
     [
      "Where it stands",
      "The agent team is in use. Choosing ideas is connected, and the online prototype replays a real episode."
     ]
    ]
   },
   {
    "head": "The team"
   },
   {
    "team": [
     [
      "Scout",
      "Finds the ideas. It looks at short videos that have just passed one million views, and turns them into ideas for my channel.",
      {
       "src": "eclaireur",
       "w": 960,
       "h": 960,
       "widths": [
        480,
        960
       ],
       "alt": ""
      }
     ],
     [
      "Virality",
      "Estimates whether a video could go viral. It scores the ideas, then the script, and says what to change to do better.",
      {
       "src": "viralite",
       "w": 960,
       "h": 960,
       "widths": [
        480,
        960
       ],
       "alt": ""
      }
     ],
     [
      "Writer",
      "Writes the script, shot by shot, with several openings and several endings to choose from.",
      {
       "src": "createur",
       "w": 960,
       "h": 960,
       "widths": [
        480,
        960
       ],
       "alt": ""
      }
     ],
     [
      "Producer",
      "Makes the video: the voice, the characters, the sets, the 3D images, the sound effects and the edit.",
      {
       "src": "producteur",
       "w": 960,
       "h": 960,
       "widths": [
        480,
        960
       ],
       "alt": ""
      }
     ],
     [
      "Reviewer",
      "Checks the work of the other four. When it finds a mistake, it sends the work back with the correction to make.",
      {
       "src": "maitre",
       "w": 960,
       "h": 960,
       "widths": [
        480,
        960
       ],
       "alt": ""
      }
     ]
    ]
   },
   {
    "text": [
     "I built this team in December 2026 for my channel GinzBlox, which publishes short 3D stories. A video takes research, writing, animation and editing. I gave each of these jobs to one agent, with its own instructions and limits.",
     "I had no place to follow them. I designed Veto to see at a glance who is working, what is ready and what they need from me."
    ]
   },
   {
    "head": "The Reviewer stops mistakes"
   },
   {
    "layout": "browser",
    "caption": "The Reviewer sends the script back: two readers out of three guessed the ending",
    "items": [
     {
      "src": "controle",
      "w": 2368,
      "h": 1362,
      "widths": [
       1184,
       2368
      ],
      "alt": "Screen “The Reviewer sends the script back”: the 10-year-old reader does not guess the ending, the 14 and 18-year-old readers do. On the left, the stack and the team list, with the Reviewer’s row active."
     }
    ]
   },
   {
    "text": [
     "Nothing reaches me before the Reviewer has seen it, so I don’t lose time reading work that isn’t ready. Here is what the checks stopped on the episode shown here:",
     "<b>Ideas.</b> One idea out of six is rejected, because its story had no trick.",
     "<b>Script.</b> Two versions fail the reading test: the ending was easy to guess. The Writer found another trick.",
     "<b>Images.</b> All 62 shots are checked. No character passes through another, and three shots with a small flaw are flagged to me."
    ]
   },
   {
    "head": "My three decisions"
   },
   {
    "layout": "aside",
    "third": true,
    "caption": "Choosing the ideas",
    "text": "I get five ideas, already scored and checked. I tick the three I like best, click “Yes”, and the Writer starts writing. On the right of the screen, Veto always says what will happen if I answer yes or no.",
    "items": [
     {
      "video": "choix-1.mp4",
      "poster": "choix-1-poster.webp",
      "w": 1080,
      "h": 800,
      "label": "Choosing the ideas",
      "alt": "The cursor ticks three ideas, then clicks “Yes, have these ideas written”. The Writer starts on the script."
     }
    ]
   },
   {
    "layout": "aside",
    "third": true,
    "caption": "Approving the script",
    "text": "Veto first shows the lines that changed since I last read the script. If I refuse, I pick a reason, and the Writer starts again knowing it. A reason that applies to every episode can become a rule for the whole team.",
    "items": [
     {
      "video": "choix-2.mp4",
      "poster": "choix-2-poster.webp",
      "w": 1080,
      "h": 800,
      "label": "Approving the script",
      "alt": "The cursor clicks “No, have it rewritten”, then picks the reason “Not clear”. The Writer starts again, and the script comes back with the reason shown at the top."
     }
    ]
   },
   {
    "layout": "aside",
    "third": true,
    "caption": "Settling the images",
    "text": "Rendering the video takes 3 hours 40 minutes, so I check before I start it. I only look at the three images the Reviewer flagged: I keep each one, or have it redone. Then I start the video.",
    "items": [
     {
      "video": "choix-3.mp4",
      "poster": "choix-3-poster.webp",
      "w": 1080,
      "h": 800,
      "label": "Settling the images",
      "alt": "The cursor picks “Keep” or “Redo” for each of the three images, then clicks “Yes, start the video”. The Producer finishes the video."
     }
    ]
   },
   {
    "head": "The finished video"
   },
   {
    "layout": "aside",
    "caption": "“The playground games are for real”",
    "text": [
     "Here is a silent extract from the video the team made. Milo takes a ball in the face, then remembers the rule: heads don’t count. That is the trick the Writer found after two rejected versions.",
     "<b>The full episode:</b> 79 seconds, 62 shots, 78 sound effects.",
     "<b>The channel:</b> 17 videos and 229,905 views as of 18 December 2026."
    ],
    "items": [
     {
      "video": "e32.mp4",
      "poster": "e32-poster.webp",
      "w": 540,
      "h": 960,
      "label": "Extract from the finished video",
      "alt": "Extract from the 3D video: in a school playground, Milo takes a ball in the face, smiles, then heads it back at Bazooka."
     }
    ]
   },
   {
    "head": "The team learns"
   },
   {
    "layout": "browser",
    "caption": "The channel’s results help choose the next ideas",
    "items": [
     {
      "src": "publiees",
      "w": 2368,
      "h": 1362,
      "widths": [
       1184,
       2368
      ],
      "alt": "Screen “Published videos”: 17 videos and 229,905 views, the record at 31,685 views, the lesson learned from a story that was too complicated, then the list of videos."
     }
    ]
   },
   {
    "text": [
     "After each release, Virality looks at the views and updates its criteria. The most watched video is built on a rule you can understand in one sentence, so it became the model for the next ideas. Another one had a story that was too complicated: since then, every script goes through a reading test.",
     "All these rules fit on one page, which the five agents read before they work. When a rule changes, the new one replaces the old one, so nobody follows two conflicting instructions."
    ]
   },
   {
    "head": "Four versions"
   },
   {
    "layout": "browser-pair",
    "caption": "Version 1 was a grey console. Version 2 filled the screen with colour at every step.",
    "items": [
     {
      "src": "v1-grise",
      "w": 2368,
      "h": 1362,
      "widths": [
       1184,
       2368
      ],
      "alt": "First version: grey menu on the left, ten image thumbnails of equal weight, badges and labels."
     },
     {
      "src": "v2-orange",
      "w": 2368,
      "h": 1362,
      "widths": [
       1184,
       2368
      ],
      "alt": "Second version: the tower on a lavender background, and a large orange-red panel with a huge title, “Five ideas. Three get through.”"
     }
    ]
   },
   {
    "layout": "browser-pair",
    "caption": "Version 3 stacked 3D blocks. Version 4, this one, shows the whole team and gives the decision its own column.",
    "items": [
     {
      "src": "v3-tour",
      "w": 2368,
      "h": 1362,
      "widths": [
       1184,
       2368
      ],
      "alt": "Third version: a tower of 3D blocks on yellow, the list of ideas, and the buttons “Refuse all” and “Have these ideas written” at the bottom of the screen."
     },
     {
      "src": "idees",
      "w": 2368,
      "h": 1362,
      "widths": [
       1184,
       2368
      ],
      "alt": "Current version: the stack and the team on the left, the ideas in the centre, and on the right the panel “Your turn to decide”, with the question and what happens if I say yes or no."
     }
    ]
   },
   {
    "text": [
     "I reworked the interface until you could tell straight away who is working and what I am being asked. The screen now always follows the same order: the team on the left, its work in the centre, my answer on the right."
    ]
   },
   {
    "head": "The identity"
   },
   {
    "layout": "full",
    "caption": "The diamond inside the “o” is the black slab, the piece that stands for my decision. The app icon reuses this “o”.",
    "items": [
     {
      "src": "logo",
      "w": 2200,
      "h": 1238,
      "widths": [
       1100,
       2200
      ],
      "alt": "The Veto logo in black on yellow, then yellow on black, and the app icon, the “o” of the logo with its diamond, in black on a yellow square, in three sizes."
     }
    ]
   },
   {
    "text": [
     "Each agent has its own shape and colour. When it finishes, its piece lands on the stack, and a black slab lands when it is my turn to answer. The screen turns yellow while the team works, and light again when there is something to read and choose."
    ]
   },
   {
    "layout": "phones",
    "caption": "On a phone, I can answer the same three questions",
    "items": [
     {
      "src": "t-idees",
      "w": 1170,
      "h": 2370,
      "widths": [
       390,
       780,
       1170
      ],
      "alt": "Veto on a phone: the three decision markers, the stack on yellow, then the ideas and the Reviewer’s check. The two buttons stay at the bottom of the screen.",
      "sb": "#faf8ef"
     },
     {
      "src": "t-texte",
      "w": 1170,
      "h": 2370,
      "widths": [
       390,
       780,
       1170
      ],
      "alt": "The script on a phone: the Reviewer’s check, the changed lines, and at the bottom “Yes, approve the script” and “No, have it rewritten”.",
      "sb": "#faf8ef"
     },
     {
      "src": "t-images",
      "w": 1170,
      "h": 2370,
      "widths": [
       390,
       780,
       1170
      ],
      "alt": "The images on a phone: the Reviewer’s check, then the flagged shots to scroll through.",
      "sb": "#faf8ef"
     }
    ]
   },
   {
    "head": "The design system"
   },
   {
    "layout": "pair",
    "caption": "Each colour has one role, and eight text sizes are enough",
    "items": [
     {
      "src": "ds-couleurs",
      "w": 1100,
      "h": 960,
      "widths": [
       550,
       1100
      ],
      "alt": "Veto’s five colours and their roles: yellow when the team is working, black when I decide, cream for reading, beige for a set-back block, grey for secondary text."
     },
     {
      "src": "ds-textes",
      "w": 1100,
      "h": 960,
      "widths": [
       550,
       1100
      ],
      "alt": "Veto’s eight text sizes, from 50 to 13 pixels, in Archivo on yellow, each with a phrase from the interface."
     }
    ]
   },
   {
    "layout": "pair",
    "caption": "The question asked after a refusal, and the button in its five states",
    "items": [
     {
      "src": "ds-question",
      "w": 1100,
      "h": 960,
      "widths": [
       550,
       1100
      ],
      "alt": "Veto’s “Why this refusal?” block, with three answers: Not clear, Not funny enough, Ending guessed. Each one shows the rule it can create."
     },
     {
      "src": "ds-etats",
      "w": 1100,
      "h": 960,
      "widths": [
       550,
       1100
      ],
      "alt": "The “Yes, approve the script” button at rest, hovered, pressed, reached by keyboard and unavailable."
     }
    ]
   },
   {
    "text": [
     "Yellow shows that the team is working, and black that it is my turn to decide. The light background is for reading. Each colour keeps that role from one screen to the next, so one look is enough to know who is in charge.",
     "Before tidying up, I counted: the prototype used 23 text sizes and 9 animation durations, sometimes half a pixel apart. I kept eight sizes, plus one just for the closing title, and three durations: 140 ms to answer a gesture, 220 ms to change a state, 340 ms to open a panel.",
     "I gathered everything in one documentation. The nine components run there with the prototype’s real styles, state by state, and each choice is explained."
    ],
    "cta": {
     "href": "/proto/veto/design-system/",
     "label": "Open the design system (in French)"
    }
   },
   {
    "head": "Where Veto stands"
   },
   {
    "text": [
     "<b>What works.</b> The five agents really do the work, in Claude Code. On my computer, Veto already reads their files and passes on my choice of ideas. For the script and the images, I still answer in the conversation.",
     "<b>What you can try.</b> The online prototype replays a real episode, with the real ideas, script and images. The agents are simulated, and the interface is in French.",
     "<b>What’s next.</b> I want to connect the other two decisions, then make ten full videos with Veto. Then I will know how much time it saves me."
    ]
   },
   {
    "head": "How it was made"
   },
   {
    "text": [
     "I built the prototype with Claude Code, in HTML, CSS and JavaScript. The images in the videos come from Blender. Before designing Veto, I looked at how other tools ask a person for approval, such as <a href=\"https://docs.langchain.com/oss/python/langchain/human-in-the-loop\" target=\"_blank\" rel=\"noopener\">LangChain<span class=\"sr-only\"> (new tab)</span></a>. They show one action at a time. I wanted to show the whole team."
    ]
   }
  ]
 },
 {
  "id": "doublure",
  "summary": "Photos of clothes become Vinted listings, and the seller has the last word.",
  "title": "Doublure",
  "kind": "Mobile app, AI",
  "role": "Product design · Identity · Prototype",
  "year": "Dec 2026",
  "tools": "Claude Code, PhotoCraft, HTML, CSS, JavaScript",
  "link": "/proto/doublure/",
  "linkLabel": "Try the prototype",
  "video": {
   "src": "demo.mp4",
   "poster": "demo-poster.webp",
   "w": 864,
   "h": 1080,
   "caption": "Four listings, from photos to publishing",
   "desc": "The video follows a sale in the prototype. I open my photos and take all thirteen, in no order. Doublure groups them by garment and writes four listings. I answer a question about the condition of the hoodie and add the photo the trainers were missing. I read the t-shirt listing, tap the size to see the label it was read from, approve it, then publish. Doublure puts the four listings online, one by one."
  },
  "proto": true,
  "cover": {
   "w": 1616,
   "tint": "#d1121b",
   "card": true
  },
  "hero": {
   "src": "accueil",
   "w": 2880,
   "h": 1620,
   "widths": [
    1440,
    2880
   ],
   "alt": "Doublure poster on a red background: the logo in white, the sentence “Your photos become Vinted listings.”, and two offset phones. In front, the listing for a hoodie with a question about its condition; behind, the listing for a t-shirt ready to be approved."
  },
  "pitch": "Writing one Vinted listing took me about ten minutes. I designed Doublure, a mobile app that does it from the photos. It groups the clothes, writes the listings and publishes them on Vinted once the seller has read them.",
  "facts": [
   [
    "Context",
    "Personal project"
   ],
   [
    "Status",
    "Prototype, concept not affiliated with Vinted"
   ],
   [
    "Role",
    "Research, identity, interface, prototype"
   ],
   [
    "Starting point",
    "11 of my own real listings"
   ]
  ],
  "story": true,
  "gallery": [
   {
    "brief": [
     [
      "What it does",
      "It puts a whole pile of clothes up for sale in one go. A Vinted listing has 11 fields, and the app fills them in from the photos."
     ],
     [
      "Who it’s for",
      "People who want to empty their wardrobe, but are put off by typing out every listing."
     ],
     [
      "How it works with Vinted",
      "You connect your account once, then Doublure publishes the approved listings there. Buyers, messages, payment and shipping stay on Vinted."
     ]
    ]
   },
   {
    "head": "How it works"
   },
   {
    "steps": [
     [
      "Pick your photos",
      "Take them all, in any order.",
      {
       "src": "etape-1",
       "w": 1000,
       "h": 1120,
       "widths": [
        500,
        1000
       ],
       "alt": "“Your photos” grid: thirteen photos of clothes in no order, all ticked."
      }
     ],
     [
      "Let the app write",
      "Doublure groups the photos by garment, reads the labels and writes a listing for each one.",
      {
       "src": "etape-2",
       "w": 1000,
       "h": 1120,
       "widths": [
        500,
        1000
       ],
       "alt": "Screen “Doublure is writing your listings”: the hoodie and the trousers already have a name and a price, and the other two garments still show their photos."
      }
     ],
     [
      "Check",
      "You read each listing once. If a photo isn’t enough, the app asks its question in the same place.",
      {
       "src": "etape-3",
       "w": 1000,
       "h": 1120,
       "widths": [
        500,
        1000
       ],
       "alt": "Question “What condition is it in?” under the photo of the hoodie, with four answers: New, Very good, Good, Satisfactory."
      }
     ],
     [
      "Publish",
      "The approved listings go to the seller’s Vinted profile together.",
      {
       "src": "etape-4",
       "w": 1000,
       "h": 1120,
       "widths": [
        500,
        1000
       ],
       "alt": "Screen “4 listings online”, with the photo and price of each item."
      }
     ]
    ]
   },
   {
    "head": "Where the idea came from"
   },
   {
    "text": [
     "In October 2026 I put 11 items up for sale on Vinted, and wrote down everything that wasted my time. The form deleted the title and description after analysing the photos, men’s clothes ended up in the women’s section, and the suggested price was €1 or €2 for items I was listing at €5 to €45.",
     "Yet most of the answers were already in my photos: the brand, the size, the colour, the visible flaws. So I imagined an app that starts from the photos, not from a form."
    ]
   },
   {
    "layout": "full",
    "caption": "Where the prototype starts: thirteen of my photos, showing four garments",
    "items": [
     {
      "src": "tas",
      "w": 2200,
      "h": 1238,
      "widths": [
       1100,
       2200
      ],
      "alt": "Thirteen photos of clothes in no order on light grey: Puma trainers, a hoodie, purple trousers, a black t-shirt and their labels."
     }
    ]
   },
   {
    "head": "Three gestures"
   },
   {
    "layout": "aside",
    "third": true,
    "caption": "See where a detail comes from",
    "text": "Each line of the listing carries a small piece of the photo it was read from. Tap the line and its lining opens right below: the label, enlarged, and the options to correct it. The listing stays in view, and you don’t have to open your photos again.",
    "items": [
     {
      "video": "geste-1.mp4",
      "poster": "geste-1-poster.webp",
      "w": 864,
      "h": 992,
      "label": "See where a detail comes from",
      "alt": "A finger taps the “Size” line of the t-shirt listing. A red panel opens below the line and shows the label where size L was read, with the other sizes to choose from."
     }
    ]
   },
   {
    "layout": "aside",
    "third": true,
    "caption": "Answer a question",
    "text": "When a photo isn’t enough, the app asks. Here it circles the three pale marks it saw on the hoodie, then lets the seller choose the condition. It gives its opinion after the answer, so as not to influence it, and the seller’s choice always wins.",
    "items": [
     {
      "video": "geste-2.mp4",
      "poster": "geste-2-poster.webp",
      "w": 864,
      "h": 992,
      "label": "Answer a question",
      "alt": "Doublure circles three marks on the photo of the hoodie and asks what condition it is in. A finger picks “Satisfactory”. The app replies that it would have said “Good”, and that the seller’s answer is what counts."
     }
    ]
   },
   {
    "layout": "aside",
    "third": true,
    "caption": "Publish in one go",
    "text": "Once every listing has been read, a single button publishes them. They go one by one, and each shows where it is. The app asks you to connect your Vinted account at that point, and only once. You can also take everything down from the same screen.",
    "items": [
     {
      "video": "geste-3.mp4",
      "poster": "geste-3-poster.webp",
      "w": 864,
      "h": 992,
      "label": "Publish in one go",
      "alt": "A finger presses “Publish the 4 listings”. The listings go one by one from “Publishing” to “Online”."
     }
    ]
   },
   {
    "head": "Nothing blocks the sale"
   },
   {
    "layout": "phones",
    "caption": "A missing photo, an unreadable label, a dropped connection",
    "items": [
     {
      "src": "t-photo",
      "w": 1170,
      "h": 2370,
      "widths": [
       390,
       780,
       1170
      ],
      "alt": "Trainers listing, answer “Later”: it waits in the drafts, and the others go without it.",
      "sb": "#ffffff"
     },
     {
      "src": "t-doublure",
      "w": 1170,
      "h": 2370,
      "widths": [
       390,
       780,
       1170
      ],
      "alt": "“Material” line open on the t-shirt listing. The app says it could not read the label, that it made nothing up, and offers four materials.",
      "sb": "#ffffff"
     },
     {
      "src": "t-coupure",
      "w": 1170,
      "h": 2370,
      "widths": [
       390,
       780,
       1170
      ],
      "alt": "Three listings are online. The trousers listing did not go through because of the connection, and a button offers to try again.",
      "sb": "#ffffff"
     }
    ]
   },
   {
    "text": [
     "If a photo is missing, the listing waits as a draft and the others go without it. When a label can’t be read, the app leaves the field empty instead of making something up. And if the connection drops, it says which listing did not go through and offers to try again, without losing any correction."
    ]
   },
   {
    "head": "What the AI reads in my photos"
   },
   {
    "layout": "full",
    "caption": "Across 11 of my items, the brand is right 11 times and the size 10 times. Condition is easier to judge with the garment in your hands, so the app asks.",
    "items": [
     {
      "src": "lecture",
      "w": 2200,
      "h": 1238,
      "widths": [
       1100,
       2200
      ],
      "alt": "Table: for 11 items, the brand is right 11 times, the size 10 times with one blank, the price 10 times, the colours 9 times and the condition 7 times."
     }
    ]
   },
   {
    "text": [
     "To find out what the app could fill in alone, I gave Claude the photos of my 11 items, without the listings, then compared its answers with what I had published. It reads what is written on a label very well, and leaves the field empty when the label isn’t in a photo.",
     "For condition, it was right 7 times out of 11: a photo doesn’t always show whether a garment has been worn. This test settled who does what. The app fills in what can be read, and asks for what only the seller can know."
    ]
   },
   {
    "head": "Five versions"
   },
   {
    "layout": "phones",
    "caption": "Version 1 with its green ticks, version 3 with one pattern per garment, version 4 with the listing turned over",
    "items": [
     {
      "src": "v1-coches",
      "w": 1170,
      "h": 2532,
      "widths": [
       390,
       780,
       1170
      ],
      "alt": "First version: a white form where each detail is followed by its source and a green tick.",
      "sb": "#fbfaf8"
     },
     {
      "src": "v3-motifs",
      "w": 1170,
      "h": 2532,
      "widths": [
       390,
       780,
       1170
      ],
      "alt": "Third version: four listings on bright striped, checked, wavy and dotted backgrounds.",
      "sb": "#ffffff"
     },
     {
      "src": "v4-retournee",
      "w": 1170,
      "h": 2532,
      "widths": [
       390,
       780,
       1170
      ],
      "alt": "Fourth version: the red reverse of the hoodie listing, with the source of each detail. The listing itself is no longer visible.",
      "sb": "#fbfaf8"
     }
    ]
   },
   {
    "text": [
     "<b>Version 1.</b> Each detail already had its source. I kept that and removed the green ticks, which made you want to approve everything without reading.",
     "<b>Versions 2 and 3.</b> The listing turned over to show its sources, first in orange, then with one pattern per garment. I kept the large garments, and cut the colours down to one.",
     "<b>Version 4.</b> The listing turned inside out like a jacket, onto a red lining. I liked the gesture, but it hid the listing just when you were checking it, and you had to go through each garment twice: once for the questions, once for the final read.",
     "<b>Current version.</b> The lining opens below the line you tap, and questions are asked in the same place. So you go through each listing only once, and you can correct everything without changing screens.",
     "A <a href=\"https://arxiv.org/abs/2102.09692\" target=\"_blank\" rel=\"noopener\">2021 study<span class=\"sr-only\"> (new tab)</span></a> of 199 people helped me settle another point: making people think before showing them the AI’s opinion helps them stay critical. So the app asks three questions for four listings, and gives its opinion after the answer."
    ]
   },
   {
    "head": "The identity"
   },
   {
    "layout": "full",
    "caption": "The logo stacks two tags: the listing in front, its lining behind. The same drawing is the app icon.",
    "items": [
     {
      "src": "logo",
      "w": 2200,
      "h": 1238,
      "widths": [
       1100,
       2200
      ],
      "alt": "The Doublure logo, two red tags one on top of the other followed by the name in black, on a light background. On the right, on black, the logo in white and the app icon, both tags in white on a red square, in three sizes."
     }
    ]
   },
   {
    "layout": "full",
    "caption": "The app uses the same two sides: white for the listing, red for its lining",
    "items": [
     {
      "src": "faces",
      "w": 2200,
      "h": 1238,
      "widths": [
       1100,
       2200
      ],
      "alt": "Two phones side by side: the t-shirt listing, in white, with its photos and lines, then the same listing with the “Size” line open on a red panel showing the label."
     }
    ]
   },
   {
    "text": [
     "In the app, red is Doublure’s voice: what it read, what it asks. Black is for acting, as in “Approve this listing”. Everything else is white, so the clothes stand out. Prices use the tag shape from the logo."
    ]
   },
   {
    "head": "The design system"
   },
   {
    "layout": "pair",
    "caption": "Red reads and asks, black acts, and everything else leaves room for the clothes",
    "items": [
     {
      "src": "ds-couleurs",
      "w": 1100,
      "h": 960,
      "widths": [
       550,
       1100
      ],
      "alt": "Doublure’s five colours and their roles: red when the app reads and asks, black when the seller acts, white for the listing, light grey behind the photos, dark grey for secondary text."
     },
     {
      "src": "ds-textes",
      "w": 1100,
      "h": 960,
      "widths": [
       550,
       1100
      ],
      "alt": "Doublure’s eight text sizes, from 50 to 13 pixels, in white Familjen Grotesk on red, each with a phrase from the app."
     }
    ]
   },
   {
    "layout": "pair",
    "caption": "The question about the condition of the garment, and the button in its five states",
    "items": [
     {
      "src": "ds-question",
      "w": 1100,
      "h": 960,
      "widths": [
       550,
       1100
      ],
      "alt": "Doublure’s question “What condition is it in?”: the photo of the hoodie with three marks circled, then four answers, New, Very good, Good and Satisfactory."
     },
     {
      "src": "ds-etats",
      "w": 1100,
      "h": 960,
      "widths": [
       550,
       1100
      ],
      "alt": "The “Approve this listing” button at rest, hovered, pressed, reached by keyboard and unavailable."
     }
    ]
   },
   {
    "text": [
     "Doublure is used with a thumb: its main button is 56 pixels high, and every touch target is at least 44. White on red has a contrast of 5.5 to 1, above the 4.5 minimum required for comfortable reading.",
     "The prototype had ended up with 18 text sizes and 13 animation durations. Eight and three remain. Only the looping animations and the swinging label keep their own rhythm.",
     "Doublure has its own documentation. You can handle its eight components as in the app, with their rules, their states and their values."
    ],
    "cta": {
     "href": "/proto/doublure/design-system/",
     "label": "Open the design system (in French)"
    }
   },
   {
    "head": "Where Doublure stands"
   },
   {
    "text": [
     "<b>What you can try.</b> The prototype runs from the photos to publishing, with my real photos and my real listings. The photo reading and the Vinted connection are simulated, and the interface is in French. The listings did their job: of the 10 I could check again on 18 December 2026, 7 have sold.",
     "<b>What it would take to ship it.</b> Vinted has an <a href=\"https://pro-docs.svc.vinted.com/\" target=\"_blank\" rel=\"noopener\">official connection<span class=\"sr-only\"> (new tab)</span></a> for publishing from another tool. It is reserved for some professional sellers, and <a href=\"https://www.vinted.fr/terms_and_conditions\" target=\"_blank\" rel=\"noopener\">its terms<span class=\"sr-only\"> (new tab)</span></a> forbid unauthorised bots. So Doublure assumes that Vinted opens it to private sellers.",
     "<b>What sets it apart.</b> According to its page, the app <a href=\"https://apps.apple.com/app/id6761385561\" target=\"_blank\" rel=\"noopener\">VintSnap<span class=\"sr-only\"> (new tab)</span></a> already writes a listing from photos, which you then paste into Vinted. Doublure adds the check: it shows where each detail comes from, and asks when the photo isn’t enough.",
     "<b>What’s next.</b> For now, I am the only person who has tried it. I want to give it to five sellers, with their own clothes, to measure the time saved and see whether they spot a mistake planted on purpose."
    ]
   },
   {
    "head": "How it was made"
   },
   {
    "text": [
     "I built the prototype with Claude Code, in HTML, CSS and JavaScript, and cut out the clothes with PhotoCraft. It works with touch, mouse and keyboard, and its animations stop when reduced motion is on."
    ]
   }
  ]
 },
 {
  "id": "wei",
  "summary": "A student union asks for its quote from the home page, and knows what happens next.",
  "title": "WEI & GO",
  "tag": "Live",
  "kind": "Website redesign",
  "role": "Product design · Front-end",
  "year": "2026",
  "tools": "Lovable, Claude Code, React, WordPress",
  "link": "https://wei-go.fr",
  "linkLabel": "Visit wei-go.fr",
  "cover": {
   "w": 800,
   "tint": "#2d7a3a",
   "card": true,
   "wide": true
  },
  "hero": {
   "type": "browser",
   "src": "hd-accueil",
   "w": 2880,
   "h": 1602,
   "widths": [
    1440,
    2880
   ],
   "alt": "Home page of the WEI & GO website on desktop: the title “Ton WEI, inoubliable.” (your freshers’ weekend, unforgettable) over a photo of students in red celebrating, buttons to ask for a quote and see the trips, and a strip of destinations.",
   "phone": {
    "src": "hd-accueil-mobile",
    "w": 1170,
    "h": 2694,
    "widths": [
     780,
     1170
    ],
    "alt": "Home page of the WEI & GO website on a phone: the title “Ton WEI, inoubliable” in white and green, a green button to ask for a quote and a button to see the trips.",
    "sb": "photo"
   }
  },
  "pitch": "I redesigned the whole website of WEI & GO, the student travel brand of the LEZGO group. Student unions now ask for their quote from the home page, knowing what is included and what happens next. I prototyped the site in Lovable, built it with Claude Code, and it is now live.",
  "facts": [
   [
    "Client",
    "LEZGO group"
   ],
   [
    "Role",
    "Product design, prototyping, front-end"
   ],
   [
    "Tools",
    "Lovable, Claude Code, React, WordPress"
   ],
   [
    "Context",
    "Work-study job"
   ]
  ],
  "story": true,
  "gallery": [
   {
    "brief": [
     [
      "The problem",
      "The “Demande de devis” (ask for a quote) button led to the Contact page. The form sat there between the team introduction and the legal notice."
     ],
     [
      "Who it’s for",
      "Members of a student union organising their school’s freshers’ weekend. They compare several agencies, often on a phone, and have to convince their committee."
     ],
     [
      "My role",
      "I was the only person on design and front-end, up to launch. The site had to stay in the group’s WordPress, so that the team could keep editing the content."
     ]
    ]
   },
   {
    "head": "Before and after"
   },
   {
    "layout": "browser-pair",
    "caption": "The home page, before then after: six messages in a carousel, replaced by one promise and two actions",
    "items": [
     {
      "src": "hd-avant-desktop",
      "w": 2400,
      "h": 1335,
      "widths": [
       800,
       1600,
       2400
      ],
      "alt": "Former WEI and GO home page, captured from the Wayback Machine: a menu on light grey, a tagline in handwriting, a photo of a student with a megaphone and a title in handwritten letters, with a small button to ask for a quote."
     },
     {
      "src": "hd-accueil",
      "w": 2880,
      "h": 1602,
      "widths": [
       1440,
       2880
      ],
      "alt": "New home page: the title “Ton WEI, inoubliable.” over a photo of students celebrating, with buttons to ask for a quote and see the trips."
     }
    ]
   },
   {
    "layout": "phones",
    "caption": "On a phone, before then after",
    "items": [
     {
      "src": "hd-avant-mobile",
      "w": 1170,
      "h": 2532,
      "widths": [
       780,
       1170
      ],
      "alt": "Former home page on a phone: logo, handwritten tagline on two lines and breadcrumb, then a photo of a ski slope with the button to ask for a quote.",
      "sb": "#f2f2f2"
     },
     {
      "src": "hd-accueil-mobile",
      "w": 1170,
      "h": 2694,
      "widths": [
       780,
       1170
      ],
      "alt": "New home page on a phone: the title “Ton WEI, inoubliable” in white and green, a green button to ask for a quote and a button to see the trips.",
      "sb": "photo"
     }
    ]
   },
   {
    "head": "Four decisions"
   },
   {
    "layout": "aside",
    "caption": "1. An identity that speaks to students",
    "text": "The old site mixed four typefaces, two of them handwritten, on a neon green. I kept a single family, Plus Jakarta Sans, from medium to extra bold: the title goes from 16 to 112 pixels and carries the promise. For colour, I chose a forest green and a cream for the mood, and a yellow for the quote. Animations give the page rhythm, and the home page goes from sixteen sections to eight.",
    "items": [
     {
      "src": "hd-direction",
      "w": 1500,
      "h": 1260,
      "widths": [
       800,
       1500
      ],
      "alt": "Close-up of the top of the new home page: WAG logo, a label saying the brand has specialised in student travel since 2016, the title “Ton WEI, inoubliable.” in very large white and green letters, a yellow button to ask for a quote and a button to see the trips."
     }
    ]
   },
   {
    "layout": "aside",
    "caption": "2. The quote becomes a destination",
    "text": "It has its own section, reachable from the home page, instead of getting lost in the Contact page. The form asks for what the team needs to work out a price: school, type of trip, departure city, number of people, dates and budget. That is more fields than before, but each one saves an email back and forth.",
    "items": [
     {
      "src": "hd-devis-desktop",
      "w": 2400,
      "h": 2192,
      "widths": [
       800,
       1600,
       2400
      ],
      "alt": "“Devis gratuit.” (free quote) section: a white form on green with fields for name, phone, email, school, type of trip, departure city, number of people, dates and budget, and a submit button."
     }
    ]
   },
   {
    "layout": "aside",
    "caption": "3. Say what is included before anyone asks",
    "text": "The old package was described in six paragraphs. I cut it down to six blocks you can read at a glance: accommodation, meals, transport, activities, organisation and safety. A student union can reassure its committee without calling the agency.",
    "items": [
     {
      "src": "hd-inclus-desktop",
      "w": 2400,
      "h": 1325,
      "widths": [
       800,
       1600,
       2400
      ],
      "alt": "“Tout est inclus.” (everything is included) section on dark green: six blocks with icons for accommodation, meals, transport, activities, organisation and safety."
     }
    ]
   },
   {
    "layout": "aside",
    "caption": "4. Say what comes next",
    "text": "<span lang=\"fr\">“C’est simple.”</span> (it’s simple) shows the process in four steps, from the request to departure, with the timings announced by the brand. The copy switches from the formal “vous” to the friendly “tu”: it speaks to students.",
    "items": [
     {
      "src": "hd-etapes-desktop",
      "w": 2400,
      "h": 1092,
      "widths": [
       800,
       1600,
       2400
      ],
      "alt": "“C’est simple.” section on beige: four numbered steps with icons, from filling in the quote to enjoying the trip, with their timings."
     }
    ]
   },
   {
    "head": "The screens"
   },
   {
    "layout": "browser",
    "caption": "The trips, presented by format",
    "items": [
     {
      "src": "hd-sejours-desktop",
      "w": 2400,
      "h": 2683,
      "widths": [
       800,
       1600,
       2400
      ],
      "alt": "Trips section, “build the trip that suits you”: a large green card for the freshers’ weekend with a photo of a pool, then three photo cards for activities, ski trips and city trips."
     }
    ]
   },
   {
    "layout": "phones",
    "caption": "The trips and the steps, on a phone",
    "items": [
     {
      "src": "hd-sejours-mobile",
      "w": 1170,
      "h": 2532,
      "widths": [
       780,
       1170
      ],
      "alt": "Start of the trips section on a phone: title, introduction and the card for the classic trip with a photo of a pool.",
      "sb": "#ffffff"
     },
     {
      "src": "hd-etapes-mobile",
      "w": 1170,
      "h": 2532,
      "widths": [
       780,
       1170
      ],
      "alt": "“C’est simple.” section on a phone: the four steps stacked vertically with their green icons.",
      "sb": "#f5f2ec"
     }
    ]
   },
   {
    "head": "The design system"
   },
   {
    "layout": "pair",
    "caption": "Five colours, a single typeface, and headings that end in italics",
    "items": [
     {
      "src": "ds-couleurs",
      "w": 1100,
      "h": 960,
      "widths": [
       550,
       1100
      ],
      "alt": "The five colours of WEI & GO: the brand green, a deep green for the mood, a cream to give some air, the yellow of the quote and a bright green on photos."
     },
     {
      "src": "ds-textes",
      "w": 1100,
      "h": 960,
      "widths": [
       550,
       1100
      ],
      "alt": "Eight text sizes from the site in Plus Jakarta Sans, from 72 to 12 pixels. The heading “C’est simple.” ends in green italics."
     }
    ]
   },
   {
    "layout": "pair",
    "caption": "The buttons, and two of the six blocks that say what is included",
    "items": [
     {
      "src": "ds-boutons",
      "w": 1100,
      "h": 960,
      "widths": [
       550,
       1100
      ],
      "alt": "Four rounded buttons on dark green: “Devis gratuit” and “Demander un devis” in yellow, “Voir nos séjours” with a simple outline, “Voir les séjours” in white."
     },
     {
      "src": "ds-blocs",
      "w": 1100,
      "h": 960,
      "widths": [
       550,
       1100
      ],
      "alt": "Two blocks from the site on dark green, Accommodation and Catering, with a line icon in a rounded square, a title and a sentence."
     }
    ]
   },
   {
    "text": [
     "A travel page is full of photos, so I kept few rules and I repeat them everywhere. A single typeface, five main colours and, on the home page, rounded buttons. Yellow draws the eye to the quote request, and the other buttons stay white or transparent.",
     "The large headings all follow the same model: a short sentence whose ending turns to coloured italics. You recognise the brand even without its logo.",
     "The main colours are stored as variables in the site’s code. For the documentation, I measured the live site and rebuilt seven of its components. I also noted what I would improve next."
    ],
    "cta": {
     "href": "/proto/wei-go/design-system/",
     "label": "Open the design system (in French)"
    }
   },
   {
    "head": "Prototyping in code"
   },
   {
    "text": [
     "I didn’t make any Figma mockups for this project. I prototyped directly in Lovable, to judge the journey in a real browser and on a phone, and to compare several versions of a section in a few minutes. Once the direction was approved, I took the code further with Claude Code and built it into WordPress, in a child theme."
    ]
   },
   {
    "head": "And now"
   },
   {
    "text": [
     "<b>The result.</b> The team approved the redesign, and it is live on wei-go.fr: home, trips, activities, quote, contact and blog.",
     "<b>How I would judge it.</b> I would follow the share of visits that lead to a quote request, and the number of forms abandoned along the way.",
     "<b>What I would do differently.</b> I didn’t test the form with student unions before launch. Today I would run five short sessions on a phone, to check that every field can be filled in without hesitation."
    ]
   }
  ]
 },
 {
  "id": "quasar",
  "summary": "Turning an astronomy lesson into a progression game for teenagers.",
  "title": "QUASAR",
  "kind": "Educational app",
  "role": "Product design · UI",
  "year": "2025",
  "tools": "Figma, Illustrator, Photoshop",
  "link": "https://www.behance.net/gallery/227402211/QUASAR-Application-ducative",
  "linkLabel": "View on Behance",
  "cover": {
   "source": "behance",
   "w": 800,
   "tint": "#241d47"
  },
  "hero": {
   "type": "image",
   "src": "04-accueil",
   "w": 1920,
   "h": 1450,
   "widths": [
    800,
    1600,
    1920
   ],
   "alt": "Three QUASAR screens: progress on Earth then Mars, locked levels and the app’s navigation."
  },
  "pitch": "QUASAR explains the solar system to teenagers. It is a school project on a fictional brief for Acadomia. I replaced the list of chapters with a map of planets to unlock, with three mini-games.",
  "facts": [
   [
    "Context",
    "School project, fictional brief"
   ],
   [
    "Brand",
    "Acadomia"
   ],
   [
    "Audience",
    "Teenagers"
   ],
   [
    "Deliverables",
    "Logo, mobile screens, mini-games"
   ],
   [
    "Tools",
    "Figma, Illustrator, Photoshop"
   ]
  ],
  "cols": [
   [
    "The decision",
    "A lesson quickly becomes a chore when you can’t see where you are going. So I chose a progress map. Padlocks show what is left to do, stars what has been learned, and the audience already knows this model from mobile games."
   ],
   [
    "Three gestures, one loop",
    "Answering a quiz, placing the moons of Mars on their orbits, sorting the planets. The gesture changes to hold attention, but the loop stays the same: a short instruction, an action, then a success or failure screen."
   ],
   [
    "My role",
    "I worked alone, from the identity to the screens. The planet illustrations come from a library (Rizalmotret, The Noun Project), adapted to the look of the app."
   ],
   [
    "What I would do differently",
    "I didn’t test the app with teenagers. That would be the first step: seeing whether the map is enough to know where to go, without any explanation."
   ]
  ],
  "gallery": [
   {
    "head": "The screens"
   },
   {
    "layout": "pair",
    "caption": "The loading screen, then the map of levels to unlock",
    "items": [
     {
      "src": "02-chargement",
      "w": 1920,
      "h": 2345,
      "widths": [
       800,
       1600,
       1920
      ],
      "alt": "Quasar loading screen on two iPhone mockups, with the word “Loading...” in very large letters."
     },
     {
      "src": "05-maps",
      "w": 1920,
      "h": 1830,
      "widths": [
       800,
       1600,
       1920
      ],
      "alt": "Two “Maps” screens: an illustrated path through a forest links the levels."
     }
    ]
   },
   {
    "layout": "inset",
    "caption": "The main menu and its navigation bar",
    "items": [
     {
      "src": "03-menu",
      "w": 1920,
      "h": 1410,
      "widths": [
       800,
       1600,
       1920
      ],
      "alt": "“Menu” screen: Earth in the centre and the annotated navigation bar, with home, progress, lessons and settings."
     }
    ]
   },
   {
    "layout": "inset",
    "caption": "The QUASAR identity",
    "items": [
     {
      "src": "hero",
      "w": 1920,
      "h": 1250,
      "widths": [
       800,
       1600,
       1920
      ],
      "alt": "QUASAR logo, a white orbit crossed by a star, on a purple space background."
     }
    ]
   },
   {
    "head": "The mini-games"
   },
   {
    "layout": "aside",
    "caption": "The quiz, then the level completed",
    "text": "The success screen didn’t exist in my first version. Looking at my screens again later, I noted five corrections: placing the stars under the levels, creating this screen, darkening an icon that was too light, reworking the typography and replacing the pixelated images. A level has to end on a visible reward, not on a silent return to the map.",
    "items": [
     {
      "src": "06-niveaux-quiz",
      "w": 1920,
      "h": 1470,
      "widths": [
       800,
       1600,
       1920
      ],
      "alt": "Level screens: a question about the largest planet in the solar system with four illustrated answers, and a level completed screen with three stars."
     }
    ]
   },
   {
    "layout": "inset",
    "caption": "Placing the moons of Mars on their orbits",
    "items": [
     {
      "src": "07-niveaux-lunes",
      "w": 1920,
      "h": 1050,
      "widths": [
       800,
       1600,
       1920
      ],
      "alt": "Mini-game where you place the moons of Mars, Phobos and Deimos, on their orbits, in four successive states."
     }
    ]
   },
   {
    "layout": "inset",
    "caption": "Sorting the planets, rocky or gas",
    "items": [
     {
      "src": "08-niveaux-tri",
      "w": 1920,
      "h": 1180,
      "widths": [
       800,
       1600,
       1920
      ],
      "alt": "Mini-game where Neptune, Mercury, Saturn and Pluto have to be sorted into two tubes, rocky or gas planets, then the screens to go on or start again."
     }
    ]
   }
  ]
 },
 {
  "id": "lezgo",
  "summary": "Introducing a travel group and building its website in one week.",
  "title": "LEZGO",
  "tag": "Live",
  "kind": "Company website and logo",
  "role": "Logo · UI · Front-end",
  "year": "2025",
  "tools": "Illustrator, WordPress, Divi",
  "link": "https://lez-go.fr",
  "linkLabel": "Visit lez-go.fr",
  "cover": {
   "w": 780,
   "tint": "#9a928e",
   "card": true
  },
  "hero": {
   "type": "browser",
   "src": "hd-accueil",
   "w": 2880,
   "h": 1602,
   "widths": [
    1440,
    2880
   ],
   "alt": "Home page of the LEZGO website on desktop: a title about group travel over a photo of a group by a pool, with an orange contact button.",
   "phone": {
    "src": "hd-accueil-mobile",
    "w": 1170,
    "h": 2532,
    "widths": [
     780,
     1170
    ],
    "alt": "Home page of the LEZGO website on a phone: title, orange contact button and key phrases over the group photo.",
    "sb": "#f0ece4"
   }
  },
  "pitch": "The logo and website of LEZGO, the group behind several travel brands, including WEI & GO and Ze Trip. I started with the logo, then made the website that presents it.",
  "facts": [
   [
    "Client",
    "LEZGO group"
   ],
   [
    "Role",
    "Logo, mockup, front-end"
   ],
   [
    "Timeframe",
    "One week for the website"
   ],
   [
    "Context",
    "Work-study job"
   ]
  ],
  "cols": [
   [
    "The need and the context",
    "LEZGO brings together several travel brands, including WEI & GO and Ze Trip. I was given two things to do: modernise the logo without moving too far from the old one, and create the group’s website."
   ],
   [
    "My role and the deadline",
    "I did all of it: the logo, the mockup and the build. The website had to be out in one week. To meet the deadline, I started from a WordPress template. I did the logo first, then the website."
   ],
   [
    "How it shows in the interface",
    "The home page gives the group’s promise and a contact button. Then come its expertise, its partners, its figures and its commitments. The captures show the desktop and phone versions."
   ],
   [
    "The result and what I would improve",
    "The website is live. A few months later, I audited my own work: I would make the page lighter and give the brand’s orange more room. Going back over your own screens is part of the job too."
   ]
  ],
  "gallery": [
   {
    "layout": "browser",
    "caption": "The group’s expertise",
    "items": [
     {
      "src": "hd-savoir-faire-desktop",
      "w": 2400,
      "h": 1467,
      "widths": [
       800,
       1600,
       2400
      ],
      "alt": "Expertise section: rounded photos of trips and the team, alternating with three short texts on trip design, how the brands work together and people."
     }
    ]
   },
   {
    "layout": "browser",
    "caption": "The group’s figures",
    "items": [
     {
      "src": "hd-chiffres-desktop",
      "w": 2400,
      "h": 892,
      "widths": [
       800,
       1600,
       2400
      ],
      "alt": "Band with a dark blue to orange gradient showing LEZGO’s key figures: 60,000 participants, 200 local staff, 420 trips organised and 10 years of experience."
     }
    ]
   },
   {
    "layout": "browser",
    "caption": "Its commitments",
    "items": [
     {
      "src": "hd-engagements-desktop",
      "w": 2400,
      "h": 1563,
      "widths": [
       800,
       1600,
       2400
      ],
      "alt": "Commitments section over a darkened photo: introduction, contact button and four cards on team spirit, simplicity, trust and people."
     }
    ]
   },
   {
    "layout": "phones",
    "caption": "On a phone",
    "items": [
     {
      "src": "hd-accueil-mobile",
      "w": 1170,
      "h": 2532,
      "widths": [
       780,
       1170
      ],
      "alt": "Home page of the LEZGO website on a phone: title, orange contact button and key phrases over the group photo.",
      "sb": "#f0ece4"
     },
     {
      "src": "hd-chiffres-mobile",
      "w": 1170,
      "h": 2532,
      "widths": [
       780,
       1170
      ],
      "alt": "LEZGO’s four key figures stacked on a phone, in translucent cards on a blue and orange gradient.",
      "sb": "#f0ece4"
     },
     {
      "src": "hd-engagements-mobile",
      "w": 1170,
      "h": 2532,
      "widths": [
       780,
       1170
      ],
      "alt": "Commitments section on a phone: introduction, orange button and the first card, on team spirit.",
      "sb": "#003c46"
     }
    ]
   }
  ]
 },
 {
  "id": "one-piece",
  "summary": "A digital campaign and a series of mini-games set in the world of One Piece.",
  "title": "ONE PIECE S2",
  "subtitle": "<span lang=\"en\">The Grand Line Challenge</span>",
  "kind": "Campaign concept",
  "role": "Campaign art direction · Mobile UI",
  "year": "2026",
  "tools": "Figma, Photoshop, generative AI (Runway, Veo)",
  "link": "https://www.behance.net/gallery/242417537/DIGITAL-CAMPAIGN-ONE-PIECE-S2",
  "linkLabel": "View on Behance",
  "cover": {
   "source": "behance",
   "w": 800,
   "tint": "#7b807e"
  },
  "hero": {
   "type": "image",
   "src": "01-key-visual",
   "w": 1920,
   "h": 1080,
   "widths": [
    800,
    1600,
    1920
   ],
   "alt": "One Piece poster: Luffy alone in a landscape of snowy mountains and ice towers, a line announcing the country without a name, the One Piece logo and “Only on Netflix, 10 March”."
  },
  "pitch": "<span lang=\"en\">The Grand Line Challenge</span>, a digital campaign imagined for the release of season 2 of the One Piece live-action series. It is built on three activations that follow one another, from the street to the phone. I did the art direction of the campaign, then the interface of the game app that ends it. It is a master’s exercise, not a real Netflix campaign.",
  "facts": [
   [
    "Context",
    "Master’s project (2nd year)"
   ],
   [
    "Deliverables",
    "Video, DOOH posters, app"
   ],
   [
    "Role",
    "Campaign art direction, app UI"
   ],
   [
    "Tools",
    "Figma, Photoshop, generative AI (Runway, Veo)"
   ]
  ],
  "cols": [
   [
    "The starting point",
    "A second-year master’s project: imagine a campaign for season 2. My idea was that each activation should extend the previous one, to bring people into the world little by little."
   ],
   [
    "The campaign",
    "For the art direction, I first made a FOOH video with Runway and Veo, <span lang=\"fr\">“En route pour l’île de Drum”</span> (on the way to Drum Island), meant for very busy places. Then come DOOH posters, made without AI: each country has its captain, played by an influencer, and the passer-by who is detected sees their avatar join the crew. Finally, a QR code leads to the game app."
   ],
   [
    "The app",
    "On the product side, each player moves their country’s crew forward on the Grand Line map up to Drum Island, through short mini-games: a quiz, and a hunt for coordinates on a treasure map. I designed the whole journey in Figma and Photoshop, from the home screen to the end screen, with the country ranking always in view."
   ],
   [
    "What I take from it",
    "This project made me better at UI/UX. And it confirmed that one activation isn’t worth much alone: the sequence is what holds the campaign together."
   ]
  ],
  "gallery": [
   {
    "layout": "full",
    "caption": "The campaign banner",
    "items": [
     {
      "src": "02-titre-campagne",
      "w": 1920,
      "h": 1175,
      "widths": [
       800,
       1600,
       1920
      ],
      "alt": "Campaign banner: One Piece logo above the sea, the subtitle “The Grand Line Challenge” and a season 2 label."
     }
    ]
   },
   {
    "head": "The campaign: the posters"
   },
   {
    "layout": "full",
    "caption": "The poster in the metro: “Join the crew”",
    "items": [
     {
      "src": "03-dooh-affiche-metro",
      "w": 2400,
      "h": 1601,
      "widths": [
       800,
       1600,
       2400
      ],
      "alt": "Digital poster in a metro station: a character dressed as Luffy in front of the Going Merry and the Eiffel Tower, the title “Rejoins l’équipage” (join the crew), a blurred train on the right."
     }
    ]
   },
   {
    "layout": "pair",
    "caption": "The passer-by is scanned, then their avatar joins the French crew",
    "items": [
     {
      "src": "04-dooh-scan",
      "w": 2400,
      "h": 1601,
      "widths": [
       800,
       1600,
       2400
      ],
      "alt": "A passer-by stands in front of the metro screen, which shows a human figure as a blue hologram and a message saying the scan is in progress."
     },
     {
      "src": "05-dooh-equipage",
      "w": 2400,
      "h": 1601,
      "widths": [
       800,
       1600,
       2400
      ],
      "alt": "The same passer-by in front of the screen, which now shows a character dressed as Zoro, a welcome to the French crew and a QR code to play."
     }
    ]
   },
   {
    "head": "The game app"
   },
   {
    "layout": "inset",
    "caption": "The Grand Line map with the country ranking, then the quiz mini-game",
    "items": [
     {
      "src": "07-advergame-accueil-qcm",
      "w": 1920,
      "h": 1620,
      "widths": [
       800,
       1600,
       1920
      ],
      "alt": "Game screens: Grand Line map with the country ranking, then two questions from the quiz mini-game about the world of One Piece."
     }
    ]
   },
   {
    "layout": "inset",
    "caption": "The treasure mini-game, then the mission accomplished",
    "items": [
     {
      "src": "08-advergame-tresor-reussi",
      "w": 1920,
      "h": 1640,
      "widths": [
       800,
       1600,
       1920
      ],
      "alt": "Treasure mini-game screens, with a treasure map and three coordinates to choose from, then the success screens: 0.2% progress for your ship."
     }
    ]
   },
   {
    "layout": "inset",
    "caption": "The end screen: Drum Island is reached",
    "items": [
     {
      "src": "09-advergame-fin",
      "w": 1920,
      "h": 882,
      "widths": [
       800,
       1600,
       1920
      ],
      "alt": "End screen of the game: the Going Merry and Chopper in a snowy setting, with a message saying the French crew has reached Drum Island and recruits Chopper."
     }
    ]
   }
  ]
 },
 {
  "id": "livre-blanc",
  "summary": "My master’s final project: an interactive white paper on the role of visual identities in esports.",
  "title": "Du logo à la scène",
  "tag": "Live",
  "kind": "Online white paper",
  "role": "Writing · Design · Development",
  "year": "2026",
  "tools": "Next.js, Motion, Lenis, Vercel",
  "link": "https://du-logo-a-la-scene.vercel.app",
  "linkLabel": "Read the white paper",
  "cover": {
   "w": 780,
   "tint": "#1b1111",
   "card": true
  },
  "hero": {
   "type": "browser",
   "src": "hero",
   "w": 2200,
   "h": 1375,
   "widths": [
    800,
    1400,
    2200
   ],
   "alt": "Opening of the “Du logo à la scène” site on desktop: title in white and red on black, a subtitle about the six case studies, and the chapter list on the left.",
   "phone": {
    "src": "07-ouverture-mobile",
    "w": 780,
    "h": 1688,
    "widths": [
     390,
     780
    ],
    "alt": "Opening of the “Du logo à la scène” site on a phone: white and red title, centred, subtitle and contents button at the bottom.",
    "sb": "#0a0a0a"
   }
  },
  "pitch": "A white paper on how to read and design the visual identity of an esports team: six case studies, a seven-step method, and a team invented from scratch to apply it. I wrote it, laid it out and developed it myself, as a site you read by scrolling. The title means “From the logo to the stage”. It is my master’s final project at ESD Bordeaux, graded 19/20 with the jury’s congratulations.",
  "facts": [
   [
    "Context",
    "Master’s final project, 19/20 with the jury’s congratulations"
   ],
   [
    "Format",
    "Scrollytelling site, in French"
   ],
   [
    "Content",
    "6 case studies, 7-step method"
   ],
   [
    "Reading time",
    "25 minutes, free access"
   ]
  ],
  "cols": [
   [
    "The starting point",
    "In May 2025, for the LCO, I was looking for references on the identity of esports teams. I kept finding the same logos: a wolf in flames, a skull with a gaming headset, an eagle surrounded by lightning. And I found almost nothing serious in French. So I ended up writing the book I wish I had had."
   ],
   [
    "What I did",
    "I analysed six teams I have followed for years: Karmine Corp, T1, G2 Esports, Fnatic, NAVI and Team Vitality. I drew a seven-step method from them, from the brief to maintaining the identity, then tested it on HUNTERS, a fictional team: an H cut like claw marks, with two hunter’s eyes hidden in the central slit, used on the jersey and the merch."
   ],
   [
    "The design choices",
    "I didn’t want a PDF. The book is about brands that mostly live on screens, so it takes the form of a screen too: a scrollytelling site, six chapters, a table of contents always within reach and about 25 minutes of reading. A site also tells you whether it is read, which a downloaded PDF never does."
   ],
   [
    "What I take from it",
    "The best esports identities are often those that made simple choices and kept them over time. If I did it again, I would share the book while writing it, not after: I would have had feedback while I was building it."
   ]
  ],
  "gallery": [
   {
    "layout": "browser-pair",
    "caption": "Two analyses: the T1 logo, then Karmine Corp’s double palette",
    "items": [
     {
      "src": "02-logo-t1-desktop",
      "w": 1600,
      "h": 1000,
      "widths": [
       800,
       1600
      ],
      "alt": "Chapter on the logo: T1’s red logo shown in a dark frame with a caption, followed by the analysis."
     },
     {
      "src": "03-couleur-kc-desktop",
      "w": 1600,
      "h": 1000,
      "widths": [
       800,
       1600
      ],
      "alt": "Chapter on colour: a quote about the rebrand, a text on Fnatic, then Karmine Corp’s double 2026 palette in four shades: red, blue, off-white and black."
     }
    ]
   },
   {
    "head": "HUNTERS"
   },
   {
    "layout": "browser",
    "caption": "The opening of the HUNTERS chapter, the team invented to apply the method",
    "items": [
     {
      "src": "04-hunters-ouverture-desktop",
      "w": 1600,
      "h": 1000,
      "widths": [
       800,
       1600
      ],
      "alt": "Opening of chapter 6: “HUNTERS, que la chasse commence.” (let the hunt begin) in red and white on black, then the HUNTERS title and its introduction."
     }
    ]
   },
   {
    "layout": "browser-pair",
    "caption": "The identity board, then the jersey",
    "items": [
     {
      "src": "05-hunters-brand-board-desktop",
      "w": 1600,
      "h": 1000,
      "widths": [
       800,
       1600
      ],
      "alt": "HUNTERS identity board on a light background: geometric construction of the claw-shaped logo, anatomy of the logo in four steps and the Blood and Ink palette."
     },
     {
      "src": "06-hunters-maillot-desktop",
      "w": 1600,
      "h": 1000,
      "widths": [
       800,
       1600
      ],
      "alt": "The “360 ecosystem” step of HUNTERS: the black and red jersey shown alone, then worn with street clothes."
     }
    ]
   },
   {
    "layout": "phones",
    "caption": "On a phone",
    "items": [
     {
      "src": "07-ouverture-mobile",
      "w": 780,
      "h": 1688,
      "widths": [
       390,
       780
      ],
      "alt": "Opening of the “Du logo à la scène” site on a phone: white and red title, centred, subtitle and contents button at the bottom.",
      "sb": "#0a0a0a"
     },
     {
      "src": "08-hunters-mobile",
      "w": 780,
      "h": 1688,
      "widths": [
       390,
       780
      ],
      "alt": "Opening of the HUNTERS chapter on a phone: red claw logo and the line “Que la chasse commence”.",
      "sb": "#0a0a0a"
     },
     {
      "src": "09-hunters-maillot-mobile",
      "w": 780,
      "h": 1688,
      "widths": [
       390,
       780
      ],
      "alt": "HUNTERS jersey shown on a phone, with its caption, above a photo of the jersey being worn.",
      "sb": "#0d0909"
     }
    ]
   }
  ]
 },
 {
  "id": "lco",
  "summary": "An identity for an esports competition inspired by the Indian Ocean.",
  "title": "LCO",
  "kind": "Esports visual identity",
  "role": "Art direction · Identity · Motion",
  "year": "2025",
  "tools": "Illustrator, Photoshop, After Effects, generative AI (Midjourney, Runway)",
  "link": "https://www.behance.net/gallery/226161957/LCO-League-of-Legends-Championship-Overseas",
  "linkLabel": "View on Behance",
  "cover": {
   "source": "behance",
   "w": 800,
   "tint": "#257181"
  },
  "hero": {
   "type": "image",
   "src": "01-logo-anime-hd-poster",
   "w": 1920,
   "h": 1080,
   "widths": [
    800,
    1440,
    1920
   ],
   "alt": "Animation of the LCO logo, a stylised sun with rays, and the name “League of Legends Championship Overseas” on moving blue underwater waves.",
   "anim": "01-logo-anime-hd.anim.mp4",
   "animS": "01-logo-anime-hd.anim-s.mp4",
   "label": "the animated logo"
  },
  "pitch": "The visual identity of a League of Legends competition imagined for the French overseas territories, from Réunion to Martinique. It was a three-week class project, and my first project about esports.",
  "facts": [
   [
    "Context",
    "Class project, 3 weeks"
   ],
   [
    "Date",
    "May 2025"
   ],
   [
    "Deliverables",
    "Logo, poster, trophy, skins, stage"
   ],
   [
    "Tools",
    "Illustrator, Photoshop, After Effects, generative AI (Midjourney, Runway)"
   ]
  ],
  "cols": [
   [
    "The starting point",
    "The brief asked for the whole identity of a competition. I imagined the LCO, a league for the French overseas territories, from Réunion to Guadeloupe by way of Mayotte and Martinique. I come from Réunion, so the subject was close to me."
   ],
   [
    "What I did",
    "I didn’t stop at the logo, a sun with cut rays: there is also the “Make Them Shine” poster, the trophy, which I animated, a skinline for Varus, Ekko and Nami, the login screen of the game client and the stage of the final."
   ],
   [
    "The design choices",
    "The water theme carries the whole project, because it says so much about the islands: ocean blues, a sun, condensed type and a tagline, “The ocean is our glory.”"
   ],
   [
    "What I take from it",
    "When I looked for references, I found almost nothing serious in French on the identity of esports teams. That is how my white paper came about, a year later."
   ]
  ],
  "gallery": [
   {
    "layout": "full",
    "caption": "The “Make Them Shine” poster",
    "items": [
     {
      "src": "02-affiches",
      "w": 2400,
      "h": 1697,
      "widths": [
       800,
       1600,
       2400
      ],
      "alt": "Three identical posters on a tiled wall, with the tagline “Make Them Shine” in cursive letters over a wave, the date 15/05/2025 and the LCO 25 logo. A blurred passer-by walks in front."
     }
    ]
   },
   {
    "head": "The stage"
   },
   {
    "layout": "pair",
    "caption": "The logo on the venue’s screens",
    "items": [
     {
      "src": "03-mur-led",
      "w": 2400,
      "h": 1601,
      "widths": [
       800,
       1600,
       2400
      ],
      "alt": "LED wall in a dark room showing the LCO logo and the full name of the league, with silhouettes of people at a counter."
     },
     {
      "src": "04-salle",
      "w": 2400,
      "h": 1601,
      "widths": [
       800,
       1600,
       2400
      ],
      "alt": "Large stage screen in a full conference hall, showing the league’s logo and name over a wave."
     }
    ]
   },
   {
    "layout": "full",
    "caption": "The stage of the final",
    "items": [
     {
      "src": "05-scene",
      "w": 1400,
      "h": 881,
      "widths": [
       800,
       1400
      ],
      "alt": "Esports stage: hanging “LCO 25” screen, white gaming desks facing each other and a glowing blue floor."
     }
    ]
   },
   {
    "head": "The trophy"
   },
   {
    "layout": "pair",
    "caption": "The trophy, then its animation",
    "items": [
     {
      "src": "06-trophee",
      "w": 2400,
      "h": 2400,
      "widths": [
       800,
       1600,
       2400
      ],
      "alt": "Silver metal trophy shaped like a blue wave, on a dark base under beams of light, with the LCO 25 logo at the top."
     },
     {
      "src": "07-trophee-rotation-hd-poster",
      "w": 1400,
      "h": 1400,
      "widths": [
       720,
       1400
      ],
      "alt": "Animation of the trophy turning on itself on grey, showing the blue wave wrapped in the metal.",
      "anim": "07-trophee-rotation-hd.anim.mp4",
      "animS": "07-trophee-rotation-hd.anim-s.mp4",
      "label": "the turning trophy"
     }
    ]
   },
   {
    "head": "The skinline: Varus, Ekko, Nami"
   },
   {
    "layout": "full",
    "caption": "Varus",
    "items": [
     {
      "src": "08-skin-varus",
      "w": 1600,
      "h": 935,
      "widths": [
       800,
       1600
      ],
      "alt": "Illustration of the LCO skin for Varus: the champion with white hair and purple eyes holds a bow in an underwater setting."
     }
    ]
   },
   {
    "layout": "pair",
    "caption": "Ekko and Nami",
    "items": [
     {
      "src": "09-skin-ekko",
      "w": 2400,
      "h": 1330,
      "widths": [
       800,
       1600,
       2400
      ],
      "alt": "Illustration of the LCO skin for Ekko: the champion swims among corals and colourful fish, a blue sword in his hand."
     },
     {
      "src": "10-skin-nami",
      "w": 2400,
      "h": 1330,
      "widths": [
       800,
       1600,
       2400
      ],
      "alt": "Illustration of the LCO skin for Nami: the golden-tailed mermaid holds a trident in a reef."
     }
    ]
   },
   {
    "layout": "full",
    "caption": "The login screen of the game client",
    "items": [
     {
      "src": "11-client-riot",
      "w": 1920,
      "h": 1080,
      "widths": [
       800,
       1600,
       1920
      ],
      "alt": "Mockup of the Riot Games client login screen on a Windows desktop, with the Varus skin illustration on the right."
     }
    ]
   }
  ]
 }
];
window.PROJECT_ORDER = { ux: ["veto","doublure","wei","quasar","lezgo","one-piece","livre-blanc","lco"] };
