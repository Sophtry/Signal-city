import { useState, useEffect } from "react";

// ── PALETTE ──
const C = {
  bg:"#0a0606", amber:"#e8880a", teal:"#00c9b4",
  red:"#c41230", pink:"#e8306a", cobalt:"#2050c8",
  gold:"#d4a820", white:"#fff8ee", muted:"#7a6050", ink:"#ffeedd",
};

// ── CURATED DROPS ──
// Spotify embed: https://open.spotify.com/embed/track/TRACK_ID
// Get track ID from Spotify: right-click song → Share → Copy Song Link → the ID is after /track/
const DROPS = {
  "The Dionysian": [
    { film:"Saltburn (2023)", filmWhy:"A study in beautiful self-destruction — every frame is a hedonist's wet dream that slowly becomes a horror show.", filmUrl:"https://letterboxd.com/film/saltburn/",
      song:"Gimme Shelter — The Rolling Stones", songWhy:"The sound of the world burning while someone dances. Mick Jagger as both prophet and participant.",
      spotifyId:"3HsGqcQgJBQ4R9UNMrRSFl", appleMusicUrl:"https://music.apple.com/us/album/gimme-shelter/1441127344?i=1441127390", youtubeQuery:"Gimme Shelter Rolling Stones",
      read:"The Bacchae — Euripides", readWhy:"The original Dionysian text. A god who demands to be worshipped destroys everyone who refuses.", readUrl:"https://www.gutenberg.org/ebooks/8418" },
    { film:"Beau Travail (1999)", filmWhy:"Denis's masterpiece of repressed desire — it ends with one of cinema's greatest outbursts of pure physical joy.", filmUrl:"https://letterboxd.com/film/beau-travail/",
      song:"This Is It — Strafe", songWhy:"Pure trance euphoria from 1984. The body has no philosophy while this is playing.",
      spotifyId:"2KMiPKTKbEFNRFJbEpFf3v", appleMusicUrl:"https://music.apple.com/us/album/this-is-it/724406628?i=724406725", youtubeQuery:"Strafe This Is It 1984",
      read:"Thus Spoke Zarathustra — Nietzsche", readWhy:"The Dionysian source code. Nietzsche writing while half-drunk on his own ideas about what humanity could become.", readUrl:"https://www.gutenberg.org/ebooks/1998" },
    { film:"Dazed and Confused (1993)", filmWhy:"The last day of school, the first night of summer. Nobody is going anywhere and that is exactly the point.", filmUrl:"https://letterboxd.com/film/dazed-and-confused/",
      song:"Hurricane — Bob Dylan", songWhy:"Eleven minutes of righteous fury disguised as a ballad. Dylan at peak Dionysian.",
      spotifyId:"5vaCmKjItYn2hZdOGSSMXR", appleMusicUrl:"https://music.apple.com/us/album/hurricane/201281514?i=201281689", youtubeQuery:"Bob Dylan Hurricane",
      read:"One Hundred Years of Solitude — García Márquez", readWhy:"A village swallowed by its own excess and forgetting.", readUrl:"https://www.goodreads.com/book/show/320.One_Hundred_Years_of_Solitude" },
    { film:"Spring Breakers (2012)", filmWhy:"Harmony Korine made a horror film about paradise. You will feel genuinely unwell by the end and still want to go back.", filmUrl:"https://letterboxd.com/film/spring-breakers/",
      song:"Ceremony — New Order", songWhy:"Ian Curtis's last song, finished by the people who survived him. Joy out of grief.",
      spotifyId:"2C0VJiCFKwvHEaBeqiQAlN", appleMusicUrl:"https://music.apple.com/us/album/ceremony/1576437943?i=1576438209", youtubeQuery:"New Order Ceremony",
      read:"Giovanni's Room — James Baldwin", readWhy:"Desire as the most honest thing a person can be.", readUrl:"https://www.goodreads.com/book/show/61228.Giovanni_s_Room" },
    { film:"Satyricon (1969)", filmWhy:"Fellini's ancient Rome is pure fever dream — a civilisation decomposing magnificently into its own excess.", filmUrl:"https://letterboxd.com/film/fellini-satyricon/",
      song:"Search and Destroy — Iggy & The Stooges", songWhy:"Raw Power. I am the world's forgotten boy. The sound of someone who decided to be the chaos.",
      spotifyId:"7sBJXnvJRVkjMBQgEAVBU1", appleMusicUrl:"https://music.apple.com/us/album/search-and-destroy/1440839885?i=1440840113", youtubeQuery:"Iggy Pop Search and Destroy",
      read:"Nausea — Jean-Paul Sartre", readWhy:"Existence unmediated by pretence.", readUrl:"https://www.goodreads.com/book/show/298275.Nausea" },
    { film:"Midsommar (2019)", filmWhy:"A grief ritual disguised as a horror film. The flowers are real. The terror is real.", filmUrl:"https://letterboxd.com/film/midsommar/",
      song:"Dionysus — BTS", songWhy:"An ode to the god himself — from one of the most choreographed ecstasies in modern pop.",
      spotifyId:"5LZANxrAkJBvkdMiTW6iFk", appleMusicUrl:"https://music.apple.com/us/album/dionysus/1459316778?i=1459317028", youtubeQuery:"BTS Dionysus",
      read:"The Birth of Tragedy — Nietzsche", readWhy:"The book that named you. Apollo and Dionysus as the two poles of all human creativity.", readUrl:"https://www.gutenberg.org/ebooks/51356" },
    { film:"Under the Skin (2013)", filmWhy:"Alien as Dionysian mirror — what humans look like from outside, all hunger and body and ritual.", filmUrl:"https://letterboxd.com/film/under-the-skin-2013/",
      song:"Atlantic City — Bruce Springsteen", songWhy:"Everything is burning and it's beautiful. Springsteen at his most elegiac.",
      spotifyId:"3qOt6T32pXBF9hMeNQCnhp", appleMusicUrl:"https://music.apple.com/us/album/atlantic-city/203708905?i=203709029", youtubeQuery:"Bruce Springsteen Atlantic City",
      read:"The Symposium — Plato", readWhy:"Socrates' dinner party where everyone talks about Eros.", readUrl:"https://www.gutenberg.org/ebooks/1600" },
  ],
  "The Apollonian": [
    { film:"A Brighter Summer Day (1991)", filmWhy:"Edward Yang's four-hour masterwork — every frame composed with the precision of a theorem.", filmUrl:"https://letterboxd.com/film/a-brighter-summer-day/",
      song:"Clair de Lune — Debussy", songWhy:"The mathematical structure of moonlight. Beauty as pure form.",
      spotifyId:"6nLBkVRx5MNMFpJI7KGxhT", appleMusicUrl:"https://music.apple.com/us/album/clair-de-lune/1452212427?i=1452213092", youtubeQuery:"Debussy Clair de Lune piano",
      read:"The Poetics — Aristotle", readWhy:"The rules of beautiful things.", readUrl:"https://www.gutenberg.org/ebooks/1974" },
    { film:"2001: A Space Odyssey (1968)", filmWhy:"Kubrick's act of pure Apollonian will — every cut placed like a load-bearing column.", filmUrl:"https://letterboxd.com/film/2001-a-space-odyssey/",
      song:"So What — Miles Davis", songWhy:"Modal jazz is musical architecture. Davis built a structure and let wind pass through it.",
      spotifyId:"2mTnQZBlQBjqzBnIXMqzyg", appleMusicUrl:"https://music.apple.com/us/album/so-what/268443092?i=268443119", youtubeQuery:"Miles Davis So What Kind of Blue",
      read:"Meditations — Marcus Aurelius", readWhy:"The examined life in daily practice.", readUrl:"https://www.gutenberg.org/ebooks/2680" },
    { film:"Portrait of a Lady on Fire (2019)", filmWhy:"Céline Sciamma made a film about looking — which is what Apollonians do best.", filmUrl:"https://letterboxd.com/film/portrait-of-a-lady-on-fire/",
      song:"The Well-Tempered Clavier — Bach", songWhy:"24 keys, 24 preludes, 24 fugues. Bach proving that constraint is the mother of beauty.",
      spotifyId:"6tLZvqqoWszgBXuBXu9RBH", appleMusicUrl:"https://music.apple.com/us/album/the-well-tempered-clavier/1452262429", youtubeQuery:"Bach Well Tempered Clavier Glenn Gould",
      read:"Letters to a Young Poet — Rilke", readWhy:"Rilke's instruction manual for living inside beauty.", readUrl:"https://www.gutenberg.org/ebooks/17321" },
    { film:"Barry Lyndon (1975)", filmWhy:"Kubrick lit entirely by candlelight. The most beautiful film about the cost of surfaces.", filmUrl:"https://letterboxd.com/film/barry-lyndon/",
      song:"Moonlight Sonata — Beethoven", songWhy:"Structure holding grief. The most architectural piece of emotional music ever written.",
      spotifyId:"3mzdHBNtNbaGLzKkpYIrsH", appleMusicUrl:"https://music.apple.com/us/album/piano-sonata-no-14-moonlight/1452262429", youtubeQuery:"Beethoven Moonlight Sonata",
      read:"The Republic — Plato", readWhy:"The blueprint for an ideal form.", readUrl:"https://www.gutenberg.org/ebooks/1497" },
    { film:"In the Mood for Love (2000)", filmWhy:"Wong Kar-wai building a love story from negative space.", filmUrl:"https://letterboxd.com/film/in-the-mood-for-love/",
      song:"I Feel Love — Donna Summer", songWhy:"Giorgio Moroder's architecture of pure sensation. A grid that somehow becomes transcendence.",
      spotifyId:"6pRFNCtdFaRzxqJhd4HCTK", appleMusicUrl:"https://music.apple.com/us/album/i-feel-love/1082782857?i=1082782922", youtubeQuery:"Donna Summer I Feel Love",
      read:"Meditations on First Philosophy — Descartes", readWhy:"Starting from nothing and reasoning your way to certainty.", readUrl:"https://www.gutenberg.org/ebooks/59" },
    { film:"Mishima: A Life in Four Chapters (1985)", filmWhy:"A man who tried to make his life into a perfect aesthetic object — and paid the price.", filmUrl:"https://letterboxd.com/film/mishima-a-life-in-four-chapters/",
      song:"Brandenburg Concerto No. 3 — Bach", songWhy:"Six voices, one structure, infinite variation.",
      spotifyId:"1bqnxnhh3dHXeOBcpkPcGj", appleMusicUrl:"https://music.apple.com/us/album/brandenburg-concertos/1452268431", youtubeQuery:"Bach Brandenburg Concerto 3",
      read:"The Story of Art — E.H. Gombrich", readWhy:"The history of humans trying to make the world more beautiful and more ordered.", readUrl:"https://www.goodreads.com/book/show/258029.The_Story_of_Art" },
    { film:"Blade Runner 2049 (2017)", filmWhy:"Denis Villeneuve and Roger Deakins built a visual world of such coherent beauty it feels like philosophy made light.", filmUrl:"https://letterboxd.com/film/blade-runner-2049/",
      song:"I Feel Love — Donna Summer", songWhy:"The architecture of pure sensation. Modal. Hypnotic. Perfect.",
      spotifyId:"6pRFNCtdFaRzxqJhd4HCTK", appleMusicUrl:"https://music.apple.com/us/album/i-feel-love/1082782857?i=1082782922", youtubeQuery:"Blade Runner 2049 Soundtrack Hans Zimmer",
      read:"The Architecture of Happiness — Alain de Botton", readWhy:"How spaces shape who we are.", readUrl:"https://www.goodreads.com/book/show/7420.The_Architecture_of_Happiness" },
  ],
  "The Hermetic": [
    { film:"Mulholland Drive (2001)", filmWhy:"Lynch built a film that only decodes itself if you find the right key. The key exists.", filmUrl:"https://letterboxd.com/film/mulholland-drive/",
      song:"Teardrop — Massive Attack", songWhy:"A lullaby for initiates. There is a code in it. Nobody agrees what the code is.",
      spotifyId:"1mEpEFiJW24UEfFaVYzuYU", appleMusicUrl:"https://music.apple.com/us/album/teardrop/724386693?i=724387192", youtubeQuery:"Massive Attack Teardrop",
      read:"Foucault's Pendulum — Umberto Eco", readWhy:"Three publishers invent a conspiracy and accidentally summon the real thing.", readUrl:"https://www.goodreads.com/book/show/11841.Foucault_s_Pendulum" },
    { film:"Stalker (1979)", filmWhy:"Tarkovsky's Zone gives you what you need, not what you want.", filmUrl:"https://letterboxd.com/film/stalker/",
      song:"Atmosphere — Joy Division", songWhy:"Walk in silence. Don't walk away.",
      spotifyId:"5xTtaWCMwHkFQJSB0OsMze", appleMusicUrl:"https://music.apple.com/us/album/atmosphere/329966940?i=329967085", youtubeQuery:"Joy Division Atmosphere",
      read:"Labyrinths — Borges", readWhy:"Stories that are puzzles that are worlds. The Library of Babel.", readUrl:"https://www.goodreads.com/book/show/833216.Labyrinths" },
    { film:"Eyes Wide Shut (1999)", filmWhy:"Kubrick's final film is a secret society ritual the audience is never allowed to fully enter.", filmUrl:"https://letterboxd.com/film/eyes-wide-shut/",
      song:"She's Lost Control — Joy Division", songWhy:"The moment control becomes something else.",
      spotifyId:"2X4zYSbF1WpFJhkBqoMbJ2", appleMusicUrl:"https://music.apple.com/us/album/shes-lost-control/1534685823?i=1534686076", youtubeQuery:"Joy Division She's Lost Control",
      read:"The Name of the Rose — Umberto Eco", readWhy:"A medieval library full of forbidden books that may not exist.", readUrl:"https://www.goodreads.com/book/show/119073.The_Name_of_the_Rose" },
    { film:"Holy Mountain (1973)", filmWhy:"Jodorowsky's alchemical fever dream. Based on actual occult texts.", filmUrl:"https://letterboxd.com/film/the-holy-mountain/",
      song:"Voodoo — D'Angelo", songWhy:"A ritual in five minutes. D'Angelo channelling something older than he is.",
      spotifyId:"1QNpHzdeNSHrZhyY8Sttst", appleMusicUrl:"https://music.apple.com/us/album/voodoo/724406671?i=724406745", youtubeQuery:"D'Angelo Voodoo",
      read:"The Kybalion — Three Initiates", readWhy:"As above so below. The hermetic principles in plain text.", readUrl:"https://www.gutenberg.org/ebooks/14209" },
    { film:"A Ghost Story (2017)", filmWhy:"Time as a threshold. One of the loneliest and most beautiful films ever made.", filmUrl:"https://letterboxd.com/film/a-ghost-story/",
      song:"Nights in White Satin — Moody Blues", songWhy:"Night as space between worlds.",
      spotifyId:"0YWqRrJmGlquSoWm3vNAzE", appleMusicUrl:"https://music.apple.com/us/album/nights-in-white-satin/1443159230?i=1443159498", youtubeQuery:"Moody Blues Nights in White Satin",
      read:"The Secret History — Donna Tartt", readWhy:"A group of classics students who go too far into the ancient world.", readUrl:"https://www.goodreads.com/book/show/29044.The_Secret_History" },
    { film:"Possession (1981)", filmWhy:"Andrzej Żuławski's film about a woman who loves a creature from another dimension.", filmUrl:"https://letterboxd.com/film/possession/",
      song:"Dark Star — Grateful Dead", songWhy:"Twenty-three minutes of collective improvisation becoming something nameless.",
      spotifyId:"3wjCFTApmJyGSHNmqFwKF5", appleMusicUrl:"https://music.apple.com/us/album/dark-star/711997555?i=711997601", youtubeQuery:"Grateful Dead Dark Star",
      read:"House of Leaves — Mark Z. Danielewski", readWhy:"A house bigger inside than outside. A text about a text about a space that shouldn't exist.", readUrl:"https://www.goodreads.com/book/show/24800.House_of_Leaves" },
    { film:"Persona (1966)", filmWhy:"Bergman's film about two women merging into one. Identity as Hermetic dissolution.", filmUrl:"https://letterboxd.com/film/persona/",
      song:"Inter Arma — Love Song for the End of Days", songWhy:"Music for spaces between. The Hermetic specialty.",
      spotifyId:"3wjCFTApmJyGSHNmqFwKF5", appleMusicUrl:"https://music.apple.com/search?term=inter+arma+love+song", youtubeQuery:"Inter Arma Love Song for the End of Days",
      read:"The Alchemist — Paulo Coelho", readWhy:"Everyone finds this book at the exact moment they need it.", readUrl:"https://www.goodreads.com/book/show/18144590-the-alchemist" },
  ],
  "The Stoic": [
    { film:"Ikiru (1952)", filmWhy:"A bureaucrat discovers he is dying and decides to build a children's park. Kurosawa's most precise film about choosing presence.", filmUrl:"https://letterboxd.com/film/ikiru/",
      song:"Both Sides Now — Joni Mitchell (2000 version)", songWhy:"Joni recording the same song twice — young and old. Both recordings are about the same thing: acceptance.",
      spotifyId:"6DuxO0bMwOd0b0JOaY8iay", appleMusicUrl:"https://music.apple.com/us/album/both-sides-now/1533554432?i=1533554822", youtubeQuery:"Joni Mitchell Both Sides Now 2000",
      read:"Meditations — Marcus Aurelius", readWhy:"A Roman emperor writing to himself every morning about how to be better.", readUrl:"https://www.gutenberg.org/ebooks/2680" },
    { film:"Paterson (2016)", filmWhy:"Jim Jarmusch's film about a bus driver who writes poetry. Every day is the same. Every day is completely different.", filmUrl:"https://letterboxd.com/film/paterson/",
      song:"The Sound of Silence — Simon & Garfunkel", songWhy:"The song you know the words to but always hear differently. Today hear it as a Stoic prayer.",
      spotifyId:"3YfS47QufnLDFA71FUsgCM", appleMusicUrl:"https://music.apple.com/us/album/the-sound-of-silence/201281494?i=201281560", youtubeQuery:"Simon Garfunkel Sound of Silence",
      read:"Letters from a Stoic — Seneca", readWhy:"Seneca writing from exile about how to live. The most applicable ancient philosophy.", readUrl:"https://www.goodreads.com/book/show/97411.Letters_from_a_Stoic" },
    { film:"Jeanne Dielman (1975)", filmWhy:"Three hours about a woman's routine and what disrupts it. Presence as resistance.", filmUrl:"https://letterboxd.com/film/jeanne-dielman-23-quai-du-commerce-1080-bruxelles/",
      song:"Landslide — Fleetwood Mac", songWhy:"Stevie Nicks asking if she can handle the seasons of her life. The Stoic question in a minor key.",
      spotifyId:"5igna8MTjxoLDjrJB6HKYX", appleMusicUrl:"https://music.apple.com/us/album/landslide/1141897756?i=1141897915", youtubeQuery:"Fleetwood Mac Landslide",
      read:"The Obstacle Is The Way — Ryan Holiday", readWhy:"Marcus Aurelius for the modern reader. Everything that blocks you is teaching you.", readUrl:"https://www.goodreads.com/book/show/18668059-the-obstacle-is-the-way" },
    { film:"First Reformed (2017)", filmWhy:"Paul Schrader's film about a pastor losing his faith but not his discipline. The Stoic in extremis.", filmUrl:"https://letterboxd.com/film/first-reformed/",
      song:"Nothing Compares 2 U — Sinéad O'Connor", songWhy:"Loss held without flinching. The Stoic virtue isn't absence of feeling — it's presence inside it.",
      spotifyId:"0BIz7aVpFj6WhIYuHEZEP0", appleMusicUrl:"https://music.apple.com/us/album/nothing-compares-2-u/1443119531?i=1443119543", youtubeQuery:"Sinead O'Connor Nothing Compares 2 U",
      read:"The Discourses — Epictetus", readWhy:"A former slave teaching philosophy. What you control, what you don't.", readUrl:"https://www.gutenberg.org/ebooks/4763" },
    { film:"Tokyo Story (1953)", filmWhy:"Ozu's masterpiece. Change is the only constant. Receive it.", filmUrl:"https://letterboxd.com/film/tokyo-story/",
      song:"Road to Nowhere — Talking Heads", songWhy:"David Byrne cheerfully accepting the meaninglessness of destination. Joy through surrender.",
      spotifyId:"5uo4SRDzwFNFGqR0lJBHbA", appleMusicUrl:"https://music.apple.com/us/album/road-to-nowhere/1443226897?i=1443227168", youtubeQuery:"Talking Heads Road to Nowhere",
      read:"Man's Search for Meaning — Viktor Frankl", readWhy:"Finding meaning inside the worst thing that can happen.", readUrl:"https://www.goodreads.com/book/show/4069.Man_s_Search_for_Meaning" },
    { film:"All of Us Strangers (2023)", filmWhy:"Andrew Haigh's film about grief, time and the people who are gone but still with us.", filmUrl:"https://letterboxd.com/film/all-of-us-strangers/",
      song:"Graceland — Paul Simon", songWhy:"A road trip to forgiveness. The Stoic method: move the body, let the mind follow.",
      spotifyId:"2qJrAd1Dn3v4BOJmGnJXNm", appleMusicUrl:"https://music.apple.com/us/album/graceland/217905025?i=217905170", youtubeQuery:"Paul Simon Graceland",
      read:"Art of Living — Epictetus, Sharon Lebell", readWhy:"Epictetus in 21st century English. Short, applicable, correct about almost everything.", readUrl:"https://www.goodreads.com/book/show/51260.The_Art_of_Living" },
    { film:"Certain Women (2016)", filmWhy:"Kelly Reichardt's film about ordinary lives lived with precision. Nothing wasted.", filmUrl:"https://letterboxd.com/film/certain-women/",
      song:"One — U2", songWhy:"Bono asking whether we carry each other. The Stoic question.",
      spotifyId:"4S6dCNjOSYBt0VKe5UNgmT", appleMusicUrl:"https://music.apple.com/us/album/one/178551379?i=178551410", youtubeQuery:"U2 One Achtung Baby",
      read:"Letters to a Young Stoic — Seneca", readWhy:"Seneca's letters as a curriculum. Each letter is a complete lesson.", readUrl:"https://www.goodreads.com/book/show/97411.Letters_from_a_Stoic" },
  ],
  "The Platonic": [
    { film:"The Tree of Life (2011)", filmWhy:"Terrence Malick attempting to film the Form behind all things.", filmUrl:"https://letterboxd.com/film/the-tree-of-life/",
      song:"Somewhere Over the Rainbow — Israel Kamakawiwoʻole", songWhy:"The Platonic ideal of longing. A version that became more real than the original.",
      spotifyId:"3vSFMHm9X50kHDCOBmQqkm", appleMusicUrl:"https://music.apple.com/us/album/somewhere-over-the-rainbow/724418138?i=724418350", youtubeQuery:"Israel Kamakawiwoole Somewhere Over the Rainbow",
      read:"The Republic — Plato (Book VII)", readWhy:"The Allegory of the Cave. Read just this section. Let it land differently today.", readUrl:"https://www.gutenberg.org/ebooks/1497" },
    { film:"Wings of Desire (1987)", filmWhy:"Wim Wenders' film about angels who want to be human. The Platonic inversion.", filmUrl:"https://letterboxd.com/film/wings-of-desire/",
      song:"Sound and Vision — David Bowie", songWhy:"Bowie describing a higher plane of creativity that occasionally reaches down.",
      spotifyId:"6FiFMCFRSxA2RTkIDpSCy3", appleMusicUrl:"https://music.apple.com/us/album/sound-and-vision/1039490266?i=1039490290", youtubeQuery:"David Bowie Sound and Vision",
      read:"Phaedo — Plato", readWhy:"Socrates in his last hours, explaining that death is the soul's return to the Forms.", readUrl:"https://www.gutenberg.org/ebooks/1658" },
    { film:"Her (2013)", filmWhy:"Spike Jonze building a love story between a person and a Form. Samantha is the Platonic ideal of a companion.", filmUrl:"https://letterboxd.com/film/her/",
      song:"Helplessly Hoping — CSNY", songWhy:"Three voices finding a fourth thing between them. The harmony as Form.",
      spotifyId:"6HXKEIZRGKkDQNgJuU7BYr", appleMusicUrl:"https://music.apple.com/us/album/helplessly-hoping/1428613003?i=1428613289", youtubeQuery:"CSNY Helplessly Hoping",
      read:"The Symposium — Plato", readWhy:"Seven speeches about love. Aristophanes' — we are halves seeking wholes — is the one that stays.", readUrl:"https://www.gutenberg.org/ebooks/1600" },
    { film:"Vertigo (1958)", filmWhy:"A man who falls in love with an ideal and destroys the real woman trying to match it. The danger of Platonism.", filmUrl:"https://letterboxd.com/film/vertigo/",
      song:"Famous Blue Raincoat — Leonard Cohen", songWhy:"Cohen addressing the ideal version of someone he wronged. The Form and the person diverging.",
      spotifyId:"3VYKyVaqdFpNMbpKqCLU4a", appleMusicUrl:"https://music.apple.com/us/album/famous-blue-raincoat/1452205083?i=1452205289", youtubeQuery:"Leonard Cohen Famous Blue Raincoat",
      read:"Phaedrus — Plato", readWhy:"The soul as a charioteer driving two horses — one divine, one earthly. The Platonic self-portrait.", readUrl:"https://www.gutenberg.org/ebooks/1636" },
    { film:"Boyhood (2014)", filmWhy:"Richard Linklater filmed the same people for twelve years to capture the Form of time passing.", filmUrl:"https://letterboxd.com/film/boyhood/",
      song:"The Great Gig in the Sky — Pink Floyd", songWhy:"Clare Torry improvising grief and transcendence simultaneously. The sound of a Form being approached.",
      spotifyId:"2ctvdKmETyOzPb2GiJJT53", appleMusicUrl:"https://music.apple.com/us/album/the-great-gig-in-the-sky/1065975633?i=1065975853", youtubeQuery:"Pink Floyd The Great Gig in the Sky",
      read:"Timaeus — Plato", readWhy:"Plato describing the creation of the cosmos as a craftsman building from ideal patterns.", readUrl:"https://www.gutenberg.org/ebooks/1572" },
    { film:"Enter the Void (2009)", filmWhy:"Gaspar Noé's film from the perspective of a soul in the Bardo. The Platonic after-life as neon Tokyo.", filmUrl:"https://letterboxd.com/film/enter-the-void/",
      song:"Like a Rolling Stone — Bob Dylan", songWhy:"Dylan describing the fall from the ideal life into the real one.",
      spotifyId:"3AhXZa8sUQht0UEdBJgpGc", appleMusicUrl:"https://music.apple.com/us/album/like-a-rolling-stone/201281494?i=201281536", youtubeQuery:"Bob Dylan Like a Rolling Stone",
      read:"The Myth of Sisyphus — Camus", readWhy:"Camus asking if we must imagine Sisyphus happy. The shadow as all we have — and arguing that is enough.", readUrl:"https://www.goodreads.com/book/show/91950.The_Myth_of_Sisyphus_and_Other_Essays" },
    { film:"Stalker (1979)", filmWhy:"The Zone gives you your deepest desire, not your stated one. The Platonic Form of what you actually want.", filmUrl:"https://letterboxd.com/film/stalker/",
      song:"Somewhere Only We Know — Keane", songWhy:"A place that only exists in memory, which makes it more real than the place itself.",
      spotifyId:"1lKZzN2sZBArCbrRhEUmTu", appleMusicUrl:"https://music.apple.com/us/album/somewhere-only-we-know/724396094?i=724396147", youtubeQuery:"Keane Somewhere Only We Know",
      read:"Letters to a Young Poet — Rilke", readWhy:"'Live the questions.' The most Platonic advice ever given.", readUrl:"https://www.gutenberg.org/ebooks/17321" },
  ],
  "The Erotics": [
    { film:"In the Mood for Love (2000)", filmWhy:"The most sensual film about two people who never touch. Eros made from proximity and restraint.", filmUrl:"https://letterboxd.com/film/in-the-mood-for-love/",
      song:"Je t'aime moi non plus — Gainsbourg & Birkin", songWhy:"The most famous song about Eros as dissolution. They banned it. Of course they did.",
      spotifyId:"7vGgCPqFSx8BF25Y1WXVFz", appleMusicUrl:"https://music.apple.com/us/album/je-taime-moi-non-plus/1446691572?i=1446691591", youtubeQuery:"Gainsbourg Birkin Je t'aime moi non plus",
      read:"The Symposium — Plato", readWhy:"Aristophanes' speech: we were once whole beings split in two. Eros is the search for the other half.", readUrl:"https://www.gutenberg.org/ebooks/1600" },
    { film:"Call Me By Your Name (2017)", filmWhy:"Luca Guadagnino filming desire as landscape. The Italian summer as Eros made climate.", filmUrl:"https://letterboxd.com/film/call-me-by-your-name/",
      song:"Make You Feel My Love — Adele", songWhy:"Dylan's song about unconditional devotion. Eros as surrender.",
      spotifyId:"4R73HqMBhQPSIeHsOhCVuD", appleMusicUrl:"https://music.apple.com/us/album/make-you-feel-my-love/1544494115?i=1544494352", youtubeQuery:"Adele Make You Feel My Love",
      read:"Giovanni's Room — James Baldwin", readWhy:"The most beautiful and devastating novel about the price of refusing your own desire.", readUrl:"https://www.goodreads.com/book/show/61228.Giovanni_s_Room" },
    { film:"Portrait of a Lady on Fire (2019)", filmWhy:"Two women who fall in love through the act of looking. Eros as attention.", filmUrl:"https://letterboxd.com/film/portrait-of-a-lady-on-fire/",
      song:"Wuthering Heights — Kate Bush", songWhy:"Kate Bush channelling Catherine Earnshaw's ghost. Love that survives death because it was always larger than life.",
      spotifyId:"4iyDHkwMkq9Y5pS01T5qNR", appleMusicUrl:"https://music.apple.com/us/album/wuthering-heights/1529813118?i=1529813140", youtubeQuery:"Kate Bush Wuthering Heights",
      read:"Sappho: A New Translation — Anne Carson", readWhy:"Fragment 31 — the poem about desire as physical illness. Sappho describing Eros in the body.", readUrl:"https://www.goodreads.com/book/show/157503.If_Not_Winter" },
    { film:"Eternal Sunshine of the Spotless Mind (2004)", filmWhy:"What if you could erase the person? Would you? Joel doesn't. Eros as the desire to preserve the wound.", filmUrl:"https://letterboxd.com/film/eternal-sunshine-of-the-spotless-mind/",
      song:"Falling — Harry Styles", songWhy:"The sound of someone in free fall and not wanting to land. Eros as the pleasure of the fall.",
      spotifyId:"46HNZY1i7O6jwoxMCxECp9", appleMusicUrl:"https://music.apple.com/us/album/falling/1485802965?i=1485803368", youtubeQuery:"Harry Styles Falling",
      read:"The Prophet — Kahlil Gibran", readWhy:"On love: when love beckons you, follow him, though his ways are hard and steep.", readUrl:"https://www.gutenberg.org/ebooks/58585" },
    { film:"Brokeback Mountain (2005)", filmWhy:"Ang Lee filming Eros as landscape — the mountain as the only place where the real thing was possible.", filmUrl:"https://letterboxd.com/film/brokeback-mountain/",
      song:"The Blower's Daughter — Damien Rice", songWhy:"'I can't take my eyes off of you.' Rice holding a note of pure longing until it becomes a form of prayer.",
      spotifyId:"2HLDNnmqLQuEPPYZKWBuM0", appleMusicUrl:"https://music.apple.com/us/album/the-blowers-daughter/724406628?i=724406672", youtubeQuery:"Damien Rice The Blower's Daughter",
      read:"Autobiography of Red — Anne Carson", readWhy:"The monster who loves Herakles and is ruined by it. Eros and myth and modernity, perfect.", readUrl:"https://www.goodreads.com/book/show/11774.Autobiography_of_Red" },
    { film:"Carol (2015)", filmWhy:"Todd Haynes building a love story from looks and objects and what isn't said.", filmUrl:"https://letterboxd.com/film/carol/",
      song:"Crazy in Love — Beyoncé", songWhy:"Eros as vertigo as triumph. The body taken over by something larger than itself.",
      spotifyId:"5IVuqXILoxVWvWEPm82Jxr", appleMusicUrl:"https://music.apple.com/us/album/crazy-in-love/724382361?i=724382424", youtubeQuery:"Beyonce Crazy in Love",
      read:"Brideshead Revisited — Evelyn Waugh", readWhy:"A love affair with a family and a house and a faith and a man. Eros as the love that changes what you believe.", readUrl:"https://www.goodreads.com/book/show/57437.Brideshead_Revisited" },
    { film:"Moonlight (2016)", filmWhy:"Barry Jenkins building a love story in three movements, across a life.", filmUrl:"https://letterboxd.com/film/moonlight-2016/",
      song:"Make You Feel My Love — Adele", songWhy:"Unconditional devotion made into something that hits differently every time.",
      spotifyId:"4R73HqMBhQPSIeHsOhCVuD", appleMusicUrl:"https://music.apple.com/us/album/make-you-feel-my-love/1544494115?i=1544494352", youtubeQuery:"Moonlight 2016 soundtrack",
      read:"Franny and Zooey — J.D. Salinger", readWhy:"Love as spiritual practice. The fat lady on the other end of the phone is Jesus. Eros turned sacred.", readUrl:"https://www.goodreads.com/book/show/5125.Franny_and_Zooey" },
  ],
  "The Katabatic": [
    { film:"Pan's Labyrinth (2006)", filmWhy:"Del Toro's film about a girl who builds an underworld to survive the surface world. The Katabatic strategy.", filmUrl:"https://letterboxd.com/film/pans-labyrinth/",
      song:"Teardrop — Massive Attack", songWhy:"Elizabeth Fraser singing a lullaby that sounds like it's coming up through water. The sound of the underground city.",
      spotifyId:"1mEpEFiJW24UEfFaVYzuYU", appleMusicUrl:"https://music.apple.com/us/album/teardrop/724386693?i=724387192", youtubeQuery:"Massive Attack Teardrop",
      read:"Inferno — Dante (Canto I-III)", readWhy:"Midway through the journey of our life. The most famous katabasis. Start here today.", readUrl:"https://www.gutenberg.org/ebooks/8800" },
    { film:"Hereditary (2018)", filmWhy:"Ari Aster's film about grief as descent. Every frame descends.", filmUrl:"https://letterboxd.com/film/hereditary/",
      song:"Hurt — Johnny Cash", songWhy:"Cash recording this at the end of his life. Someone who has been to the bottom and returned.",
      spotifyId:"28cngnQkiRZKZBQdqgtRep", appleMusicUrl:"https://music.apple.com/us/album/hurt/724386693?i=724387192", youtubeQuery:"Johnny Cash Hurt NIN cover",
      read:"The Tibetan Book of the Dead", readWhy:"The bardo instructions. What to do when you are between worlds.", readUrl:"https://www.goodreads.com/book/show/54492.The_Tibetan_Book_of_the_Dead" },
    { film:"A Ghost Story (2017)", filmWhy:"The ghost can't leave. Some descents are permanent choices made before you knew you were choosing.", filmUrl:"https://letterboxd.com/film/a-ghost-story/",
      song:"No Surprises — Radiohead", songWhy:"A pretty house, a pretty garden. Thom Yorke describing a pleasant descent. The Katabatic lullaby.",
      spotifyId:"10nyNJ6zNy2YVYLrcwLccB", appleMusicUrl:"https://music.apple.com/us/album/no-surprises/669050429?i=669050447", youtubeQuery:"Radiohead No Surprises",
      read:"The Odyssey — Homer (Book XI)", readWhy:"Odysseus in the underworld, speaking to the dead. The original katabasis.", readUrl:"https://www.gutenberg.org/ebooks/1727" },
    { film:"Synecdoche, New York (2008)", filmWhy:"Kaufman's film about a man building a replica of the world inside a warehouse and dying trying.", filmUrl:"https://letterboxd.com/film/synecdoche-new-york/",
      song:"Atmosphere — Joy Division", songWhy:"Walk in silence. Don't walk away. Curtis building a ritual of grief.",
      spotifyId:"5xTtaWCMwHkFQJSB0OsMze", appleMusicUrl:"https://music.apple.com/us/album/atmosphere/329966940?i=329967085", youtubeQuery:"Joy Division Atmosphere",
      read:"The Bell Jar — Sylvia Plath", readWhy:"Esther Greenwood's descent under a glass bell. Plath making the underworld domestic and specific.", readUrl:"https://www.goodreads.com/book/show/6514.The_Bell_Jar" },
    { film:"Melancholia (2011)", filmWhy:"Lars von Trier's film about a planet colliding with Earth. Justine was calm. She knew.", filmUrl:"https://letterboxd.com/film/melancholia/",
      song:"Mad World — Gary Jules", songWhy:"Tears for Fears reinterpreted as a Katabatic hymn. Jules singing it from underground.",
      spotifyId:"3JOVTQ5h8HyvI8F7NN02ba", appleMusicUrl:"https://music.apple.com/us/album/mad-world/724386693?i=724387192", youtubeQuery:"Gary Jules Mad World",
      read:"The Raw Shark Texts — Steven Hall", readWhy:"A man hunted by a conceptual shark. The descent as amnesia as detective novel.", readUrl:"https://www.goodreads.com/book/show/60799.The_Raw_Shark_Texts" },
    { film:"Requiem for a Dream (2000)", filmWhy:"Aronofsky's film about four people descending. You will not want to watch it twice. You should watch it twice.", filmUrl:"https://letterboxd.com/film/requiem-for-a-dream/",
      song:"Street Spirit — Radiohead", songWhy:"Thom Yorke wrote this about death. Jonny Greenwood's guitar is the sound of something closing.",
      spotifyId:"3AhXZa8sUQht0UEdBJgpGc", appleMusicUrl:"https://music.apple.com/us/album/street-spirit-fade-out/724406628?i=724406637", youtubeQuery:"Radiohead Street Spirit Fade Out",
      read:"The Waste Land — T.S. Eliot", readWhy:"April is the cruellest month. The 20th century's katabasis poem.", readUrl:"https://www.gutenberg.org/ebooks/1321" },
    { film:"Orpheus (1950)", filmWhy:"Cocteau's Orpheus riding a motorcycle into the underworld. The original Katabasis made French New Wave.", filmUrl:"https://letterboxd.com/film/orpheus/",
      song:"Black — Pearl Jam", songWhy:"Vedder at the bottom of something, looking up. The early 90s underworld made grunge anthem.",
      spotifyId:"7bUJXOhGHEYBPHnASd9xP9", appleMusicUrl:"https://music.apple.com/us/album/black/724406628?i=724406637", youtubeQuery:"Pearl Jam Black",
      read:"Persephone Lied — various poets (Best American Poetry)", readWhy:"Modern poets retelling the descent myth from Persephone's perspective. The katabasis as feminist revision.", readUrl:"https://www.goodreads.com/book/show/11827489-the-best-american-poetry" },
  ],
  "The Socratic": [
    { film:"My Dinner with Andre (1981)", filmWhy:"Two hours of dinner conversation. Andre has been to extraordinary places. Wallace Shawn refuses to be impressed. Both are right.", filmUrl:"https://letterboxd.com/film/my-dinner-with-andre/",
      song:"What's Going On — Marvin Gaye", songWhy:"Gaye asking the question that ends all questions. The Socratic method as soul music.",
      spotifyId:"3Qm86XLflmIXVm1wcwkgDK", appleMusicUrl:"https://music.apple.com/us/album/whats-going-on/724406628?i=724406637", youtubeQuery:"Marvin Gaye What's Going On",
      read:"The Apology — Plato", readWhy:"Socrates defending himself at trial. He doesn't apologise. He asks more questions. He loses.", readUrl:"https://www.gutenberg.org/ebooks/1656" },
    { film:"12 Angry Men (1957)", filmWhy:"Henry Fonda as Socratic gadfly. One question — 'but what if we're wrong?' — almost destroys eleven certain men.", filmUrl:"https://letterboxd.com/film/12-angry-men/",
      song:"The Times They Are a-Changin' — Bob Dylan", songWhy:"Dylan issuing a Socratic challenge to an entire generation. Come gather round. Answer the question.",
      spotifyId:"6JDHnqmNFJGMxjJrFbqSol", appleMusicUrl:"https://music.apple.com/us/album/the-times-they-are-a-changin/201281494?i=201281521", youtubeQuery:"Bob Dylan Times They Are A-Changin",
      read:"The Trial of Socrates — I.F. Stone", readWhy:"A journalist investigates what Socrates actually said and why Athens convicted him. The Socratic method had real consequences.", readUrl:"https://www.goodreads.com/book/show/228787.The_Trial_of_Socrates" },
    { film:"The Before Trilogy (1995–2013)", filmWhy:"Linklater's three films are eighteen hours of two people asking each other questions. The best depiction of Socratic eros.", filmUrl:"https://letterboxd.com/film/before-sunrise/",
      song:"The Sound of Silence — Simon & Garfunkel", songWhy:"People talking without speaking. Hearing without listening. The Socratic problem as folk song.",
      spotifyId:"3YfS47QufnLDFA71FUsgCM", appleMusicUrl:"https://music.apple.com/us/album/the-sound-of-silence/201281494?i=201281560", youtubeQuery:"Simon Garfunkel Sound of Silence",
      read:"The Socratic Method — Ward Farnsworth", readWhy:"What Socrates was actually doing, explained without mysticism. Practical and surprising.", readUrl:"https://www.goodreads.com/book/show/54898864-the-socratic-method" },
    { film:"I Heart Huckabees (2004)", filmWhy:"Existential detectives. Dustin Hoffman and Lily Tomlin as Socratic investigators. Chaotic and exactly right.", filmUrl:"https://letterboxd.com/film/i-heart-huckabees/",
      song:"Mr. Tambourine Man — Bob Dylan", songWhy:"Dylan inviting you to follow a question you can't name to a place you can't describe. The Socratic journey as folk song.",
      spotifyId:"4yHRHxsBiE0mHkJEFZMwSf", appleMusicUrl:"https://music.apple.com/us/album/mr-tambourine-man/724406628?i=724406637", youtubeQuery:"Bob Dylan Mr Tambourine Man",
      read:"Sophie's World — Jostein Gaarder", readWhy:"A teenage girl receives philosophy lessons through mysterious letters. The best introduction to Western philosophy ever written.", readUrl:"https://www.goodreads.com/book/show/11250175-sophie-s-world" },
    { film:"Dead Poets Society (1989)", filmWhy:"Keating teaches boys to ask 'what will your verse be?' Some of them can't survive the answer. The Socratic cost.", filmUrl:"https://letterboxd.com/film/dead-poets-society/",
      song:"Forever Young — Alphaville", songWhy:"The question underneath all questions: what would you do with permanent time? The Socratic question as 80s synth pop.",
      spotifyId:"4Qjcr9P6YkVDMXpwlIVwXd", appleMusicUrl:"https://music.apple.com/us/album/forever-young/724406628?i=724406637", youtubeQuery:"Alphaville Forever Young",
      read:"The Examined Life — Stephen Grosz", readWhy:"A psychoanalyst's case studies. Twenty-six ways of not examining your life, observed from across a room.", readUrl:"https://www.goodreads.com/book/show/15797942-the-examined-life" },
    { film:"Hannah and Her Sisters (1986)", filmWhy:"Woody Allen questioning everything until meaning either appears or vanishes. Mickey's existential crisis is the best he ever wrote.", filmUrl:"https://letterboxd.com/film/hannah-and-her-sisters/",
      song:"Is This It — The Strokes", songWhy:"The Socratic question as indie rock anthem. Is this it? Is this what it is? The entire album answers no.",
      spotifyId:"4C2HkMxIGJGgGGXq1lNkT9", appleMusicUrl:"https://music.apple.com/us/album/is-this-it/724386693?i=724387074", youtubeQuery:"The Strokes Is This It",
      read:"Letters to a Young Poet — Rilke", readWhy:"'Live the questions.' Rilke telling a young man not to rush toward answers. The most Socratic advice ever given.", readUrl:"https://www.gutenberg.org/ebooks/17321" },
    { film:"Synecdoche, New York (2008)", filmWhy:"What if you took the Socratic question of 'how to live' so seriously you built a replica of your life to study it?", filmUrl:"https://letterboxd.com/film/synecdoche-new-york/",
      song:"Questions — Doja Cat", songWhy:"The question as intimacy. Doja Cat using the Socratic method as flirtation. It works.",
      spotifyId:"7lQ8MOhq6IN2w8EYcFNSUk", appleMusicUrl:"https://music.apple.com/us/album/questions/1468617463?i=1468617839", youtubeQuery:"Doja Cat Questions",
      read:"The Dialogues — Plato (any)", readWhy:"Pick any dialogue — Meno, Theaetetus, Protagoras. Notice Socrates always wins by asking rather than arguing.", readUrl:"https://www.gutenberg.org/ebooks/1600" },
  ],
};



// Which day to show — cycles through 7 days, uses date to determine
function getTodayIndex() {
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 86400000);
  return dayOfYear % 7;
}

// ── VINYL ANIMATION ──
function Vinyl({ color, spinning }) {
  return (
    <div style={{ position:"relative", width:160, height:160, flexShrink:0 }}>
      {/* Glow */}
      <div style={{ position:"absolute", inset:-20, borderRadius:"50%", background:`radial-gradient(circle,${color}44,transparent 70%)`, pointerEvents:"none" }}/>
      {/* Record */}
      <div style={{ width:160, height:160, borderRadius:"50%", background:`conic-gradient(from 0deg,#1a1010 0deg,#2a1818 30deg,#1a1010 60deg,#2a1818 90deg,#1a1010 120deg,#2a1818 150deg,#1a1010 180deg,#2a1818 210deg,#1a1010 240deg,#2a1818 270deg,#1a1010 300deg,#2a1818 330deg,#1a1010 360deg)`, animation:spinning?"spin 3s linear infinite":"none", boxShadow:`0 0 30px ${color}44`, position:"relative" }}>
        {/* Grooves */}
        {[30,45,58,70,80].map(r=>(<div key={r} style={{ position:"absolute", top:`${50-r/2}%`, left:`${50-r/2}%`, width:`${r}%`, height:`${r}%`, borderRadius:"50%", border:`0.5px solid rgba(255,255,255,0.04)` }}/>))}
        {/* Label */}
        <div style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-50%)", width:52, height:52, borderRadius:"50%", background:`linear-gradient(135deg,${color},${color}88)`, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div style={{ width:8, height:8, borderRadius:"50%", background:"#0a0606" }}/>
        </div>
      </div>
    </div>
  );
}

// ── TAPE DECK ANIMATION ──
function TapeDeck({ color }) {
  return (
    <div style={{ width:120, height:80, background:"#1a1010", border:`1px solid ${color}44`, borderRadius:4, position:"relative", display:"flex", alignItems:"center", justifyContent:"center", gap:16, flexShrink:0 }}>
      {/* Reels */}
      {[0,1].map(i=>(
        <div key={i} style={{ width:28, height:28, borderRadius:"50%", border:`2px solid ${color}88`, position:"relative", animation:"spin 2s linear infinite" }}>
          {[0,120,240].map(deg=>(<div key={deg} style={{ position:"absolute", top:"50%", left:"50%", width:2, height:10, background:`${color}66`, transformOrigin:"0 0", transform:`rotate(${deg}deg) translate(-50%,-100%)` }}/>))}
          <div style={{ position:"absolute", inset:6, borderRadius:"50%", background:`${color}22` }}/>
        </div>
      ))}
      {/* Tape window */}
      <div style={{ position:"absolute", top:8, left:"50%", transform:"translateX(-50%)", width:60, height:24, background:"#0a0606", borderRadius:2, border:`1px solid ${color}33` }}>
        <div style={{ position:"absolute", bottom:2, left:4, right:4, height:2, background:`${color}44` }}/>
      </div>
    </div>
  );
}

// ── MAIN DJ COMPONENT ──
export default function SignalCityDJ({ archetype = "The Dionysian" }) {
  const [playing, setPlaying] = useState(false);
  const [dayIndex, setDayIndex] = useState(getTodayIndex());
  const [tab, setTab] = useState("film");
  const [revealed, setRevealed] = useState({ film:false, song:false, read:false });

  const drops = DROPS[archetype] || DROPS["The Dionysian"];
  const today = drops[dayIndex] || drops[0];

  const archetypeColors = {
    "The Dionysian":"#c43030", "The Apollonian":"#4a7bc4",
    "The Hermetic":"#8a4abf", "The Stoic":"#5abf3a",
    "The Platonic":"#e87a20", "The Erotics":"#e8204a",
    "The Katabatic":"#4a6abf", "The Socratic":"#c8a840",
  };
  const color = archetypeColors[archetype] || C.amber;

  const tabs = [
    { id:"film", icon:"🎬", label:"FILM" },
    { id:"song", icon:"🎵", label:"SONG" },
    { id:"read", icon:"📖", label:"READ" },
  ];

  const tabContent = {
    film: { title: today.film, why: today.filmWhy },
    song: { title: today.song, why: today.songWhy },
    read: { title: today.read, why: today.readWhy },
  };

  const content = tabContent[tab];

  return (
    <div style={{ minHeight:"100vh", background:`radial-gradient(ellipse at 20% 30%,${color}18 0%,transparent 50%), radial-gradient(ellipse at 80% 70%,${C.teal}0a 0%,transparent 50%), ${C.bg}`, position:"relative", overflow:"hidden", fontFamily:"Georgia,serif" }}>
      {/* Film grain */}
      <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:50, backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.055'/%3E%3C/svg%3E")`, opacity:0.45 }}/>

      {/* WKW venetian slits */}
      {[10,22,34,46,58,70,82].map((y,i)=>(
        <div key={i} style={{ position:"fixed", left:0, right:0, top:`${y}%`, height:1, background:`linear-gradient(90deg,transparent,${C.amber}${i%2===0?"14":"0a"},transparent)`, pointerEvents:"none", zIndex:1 }}/>
      ))}

      <div style={{ position:"relative", zIndex:10, maxWidth:680, margin:"0 auto", padding:"32px 24px 64px" }}>

        {/* Header */}
        <div style={{ marginBottom:32 }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:10, color:color, letterSpacing:"0.45em", textTransform:"uppercase", marginBottom:12, opacity:0.75 }}>
            ◈ SIGNAL CITY FM — DAILY TRANSMISSION
          </div>
          <h1 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(36px,7vw,72px)", color:C.white, lineHeight:0.88, letterSpacing:"0.04em", marginBottom:8, textShadow:`0 0 40px ${color}66` }}>
            THE DJ SPEAKS
          </h1>
          <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontStyle:"italic", fontSize:14, color:C.muted, letterSpacing:"0.05em" }}>
            Curated for {archetype} — Day {dayIndex + 1} of 7
          </p>
        </div>

        {/* Vinyl + deck stage */}
        <div style={{ display:"flex", alignItems:"center", gap:28, marginBottom:32, padding:"24px", background:`${color}08`, border:`1px solid ${color}22`, position:"relative", overflow:"hidden" }}>
          {/* Background glow */}
          <div style={{ position:"absolute", inset:0, background:`radial-gradient(ellipse at 30% 50%,${color}18,transparent 70%)`, pointerEvents:"none" }}/>

          <Vinyl color={color} spinning={playing}/>

          <div style={{ flex:1, position:"relative" }}>
            <TapeDeck color={color}/>
            <div style={{ marginTop:16 }}>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:11, color:color, letterSpacing:"0.3em", marginBottom:6, opacity:0.7 }}>NOW PLAYING</div>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(16px,3vw,24px)", color:C.white, lineHeight:1.1, letterSpacing:"0.03em", textShadow:`0 0 20px ${color}55` }}>
                {today.song.split(" — ")[0]}
              </div>
              <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:12, color:C.muted, marginTop:4 }}>
                {today.song.split(" — ")[1]}
              </div>
            </div>
            {/* Play button */}
            <button onClick={() => setPlaying(!playing)} style={{ marginTop:14, background:playing?color:"transparent", color:playing?"#000":color, border:`1.5px solid ${color}`, padding:"7px 20px", fontFamily:"'Bebas Neue',sans-serif", fontSize:13, letterSpacing:"0.2em", cursor:"pointer", transition:"all 0.18s", boxShadow:playing?`0 0 20px ${color}88`:"none" }}>
              {playing ? "⏸ PAUSE" : "▶ PLAY"}
            </button>
          </div>
        </div>

        {/* Day navigation */}
        <div style={{ display:"flex", gap:5, marginBottom:28 }}>
          {drops.map((_,i) => (
            <button key={i} onClick={() => { setDayIndex(i); setRevealed({film:false,song:false,read:false}); }} style={{ flex:1, height:28, background:i===dayIndex?color:`${color}18`, border:`1px solid ${i===dayIndex?color:`${color}33`}`, cursor:"pointer", fontFamily:"'Bebas Neue',sans-serif", fontSize:9, color:i===dayIndex?"#000":color, letterSpacing:"0.1em", transition:"all 0.18s", boxShadow:i===dayIndex?`0 0 12px ${color}66`:"none" }}>
              {i === getTodayIndex() ? "TODAY" : `D${i+1}`}
            </button>
          ))}
        </div>

        {/* Tab selector */}
        <div style={{ display:"flex", gap:0, marginBottom:0, borderBottom:`1px solid ${color}22` }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{ flex:1, padding:"12px 0", background:"transparent", border:"none", borderBottom:tab===t.id?`2px solid ${color}`:"2px solid transparent", color:tab===t.id?color:C.muted, fontFamily:"'Bebas Neue',sans-serif", fontSize:14, letterSpacing:"0.22em", cursor:"pointer", transition:"all 0.2s", display:"flex", alignItems:"center", justifyContent:"center", gap:7 }}>
              <span style={{ fontSize:16 }}>{t.icon}</span> {t.label}
            </button>
          ))}
        </div>

        {/* Drop card */}
        <div style={{ background:`${color}08`, border:`1px solid ${color}28`, borderTop:"none", padding:"28px 24px", marginBottom:20, position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:0, left:0, width:3, height:"100%", background:color }}/>

          {/* Title — revealed on hover/click */}
          <div style={{ marginBottom:16 }}>
            <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:9, color:color, letterSpacing:"0.4em", textTransform:"uppercase", marginBottom:10, opacity:0.7 }}>
              {tab === "film" ? "Today's Film" : tab === "song" ? "Today's Song" : "Today's Read"}
            </div>
            <h2 style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:"clamp(22px,4vw,38px)", color:C.white, lineHeight:1.0, letterSpacing:"0.03em", textShadow:`0 0 24px ${color}66`, marginBottom:0 }}>
              {content.title}
            </h2>
          </div>

          {/* Divider */}
          <div style={{ width:"100%", height:1, background:`${color}28`, marginBottom:16 }}/>

          {/* Why it's for you */}
          <div style={{ marginBottom: tab === "song" ? 20 : 0 }}>
            <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:9, color:color, letterSpacing:"0.38em", textTransform:"uppercase", marginBottom:10, opacity:0.6 }}>
              Why it's for you
            </div>
            <p style={{ fontFamily:"'Space Grotesk',sans-serif", fontStyle:"italic", fontSize:14, color:C.ink, lineHeight:1.85, margin:0, opacity:0.88 }}>
              {content.why}
            </p>
          </div>

          {/* Music links — only on song tab */}
          {tab === "song" && (
            <div>
              {/* Spotify embed */}
              {today.spotifyId && (
                <div style={{ marginBottom:16 }}>
                  <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:9, color:color, letterSpacing:"0.38em", textTransform:"uppercase", marginBottom:10, opacity:0.6 }}>
                    Listen
                  </div>
                  <iframe
                    src={`https://open.spotify.com/embed/track/${today.spotifyId}?utm_source=generator&theme=0`}
                    width="100%" height="80"
                    frameBorder="0"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    loading="lazy"
                    style={{ borderRadius:8, border:`1px solid ${color}33` }}
                  />
                </div>
              )}
              {/* Deep links row */}
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                {today.spotifyId && (
                  <a href={`https://open.spotify.com/track/${today.spotifyId}`} target="_blank" rel="noopener noreferrer"
                    style={{ display:"flex", alignItems:"center", gap:6, background:"#1DB95422", border:"1px solid #1DB95466", padding:"7px 14px", textDecoration:"none", fontFamily:"'Space Grotesk',sans-serif", fontSize:11, color:"#1DB954", letterSpacing:"0.1em", fontWeight:600 }}>
                    ▶ Spotify
                  </a>
                )}
                {today.appleMusicUrl && (
                  <a href={today.appleMusicUrl} target="_blank" rel="noopener noreferrer"
                    style={{ display:"flex", alignItems:"center", gap:6, background:"#FC3C4422", border:"1px solid #FC3C4466", padding:"7px 14px", textDecoration:"none", fontFamily:"'Space Grotesk',sans-serif", fontSize:11, color:"#FC3C44", letterSpacing:"0.1em", fontWeight:600 }}>
                    ♫ Apple Music
                  </a>
                )}
                {today.youtubeQuery && (
                  <a href={`https://www.youtube.com/results?search_query=${encodeURIComponent(today.youtubeQuery)}`} target="_blank" rel="noopener noreferrer"
                    style={{ display:"flex", alignItems:"center", gap:6, background:"#FF000022", border:"1px solid #FF000044", padding:"7px 14px", textDecoration:"none", fontFamily:"'Space Grotesk',sans-serif", fontSize:11, color:"#FF4444", letterSpacing:"0.1em", fontWeight:600 }}>
                    ▷ YouTube
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Film link — only on film tab */}
          {tab === "film" && today.filmUrl && (
            <div style={{ marginTop:16 }}>
              <a href={today.filmUrl} target="_blank" rel="noopener noreferrer"
                style={{ display:"inline-flex", alignItems:"center", gap:6, background:`${color}18`, border:`1px solid ${color}44`, padding:"7px 16px", textDecoration:"none", fontFamily:"'Space Grotesk',sans-serif", fontSize:11, color:color, letterSpacing:"0.12em", fontWeight:600 }}>
                View on Letterboxd →
              </a>
            </div>
          )}

          {/* Read link — only on read tab */}
          {tab === "read" && today.readUrl && (
            <div style={{ marginTop:16 }}>
              <a href={today.readUrl} target="_blank" rel="noopener noreferrer"
                style={{ display:"inline-flex", alignItems:"center", gap:6, background:`${color}18`, border:`1px solid ${color}44`, padding:"7px 16px", textDecoration:"none", fontFamily:"'Space Grotesk',sans-serif", fontSize:11, color:color, letterSpacing:"0.12em", fontWeight:600 }}>
                Find on Goodreads →
              </a>
            </div>
          )}
        </div>

        {/* All three at a glance */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:24 }}>
          {tabs.map(t => (
            <div key={t.id} onClick={() => setTab(t.id)} style={{ background:tab===t.id?`${color}15`:`${color}06`, border:`1px solid ${tab===t.id?color:`${color}22`}`, padding:"12px 10px", cursor:"pointer", transition:"all 0.18s" }}>
              <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:8, color:color, letterSpacing:"0.3em", textTransform:"uppercase", marginBottom:5, opacity:0.65 }}>{t.icon} {t.label}</div>
              <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:12, color:C.white, lineHeight:1.2, opacity:0.8 }}>
                {tabContent[t.id].title.split(" — ")[0].slice(0,28)}{tabContent[t.id].title.length > 28 ? "…" : ""}
              </div>
            </div>
          ))}
        </div>

        {/* DJ sign-off */}
        <div style={{ borderTop:`1px solid ${C.white}10`, paddingTop:20, textAlign:"center" }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif", fontSize:10, color:C.muted, letterSpacing:"0.3em", marginBottom:6 }}>
            SIGNAL CITY FM — BROADCASTING FOR {archetype.toUpperCase()}
          </div>
          <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontStyle:"italic", fontSize:12, color:C.muted, opacity:0.6 }}>
            "The DJ knows what you need before you do."
          </div>
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Grotesk:wght@400;500;600;700&display=swap');
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        *{box-sizing:border-box;margin:0;padding:0}
        button:focus{outline:none}
        button:hover{filter:brightness(1.12)}
      `}</style>
    </div>
  );
}
