import kashi from "@/assets/Kashi.jpg";
import electricity from "@/assets/Electricity.jpg";
import dehradun from "@/assets/dehradun.jpg";
import amritsar from "@/assets/Amritsar.jpg";
import delhi from "@/assets/Delhi.jpg";
import taj from "@/assets/Taj.jpg";
import adikailash from "@/assets/AdiKailash.jpg";
import robotnature from "@/assets/RobotNature.jpg";
import gurdum from "@/assets/Gurdum.jpeg";
import bolpur from "@/assets/Bolpur.jpg";
import bolpurPuja from "@/assets/BolpurPuja.jpg";
import teesta from "@/assets/Teesta.jpg";
import teestaDeal from "@/assets/TeestaDeal.jpg";
import teestaRaft from "@/assets/TeestaRaft.jpg";
import teestaSelfie from "@/assets/TeestaSelfie.jpg";
import nepal from "@/assets/Nepal.jpg";
import nepalGroup from "@/assets/NepalGroup.jpg";
import nepalKitten from "@/assets/NepalKitten.jpg";
import nepalSunglasses from "@/assets/NepalSunglasses.jpg";
import nepalBench from "@/assets/NepalBench.jpg";

export interface BlogPostLocation {
  name: string;
  lat: number;
  lng: number;
  planned?: boolean; // not visited yet: shown as a dashed pin on the home page map
}

export interface MarginNote {
  on: string; // a few words copied from the paragraph the note sits beside
  text: string;
}

export interface PostPhoto {
  after: string; // a few words copied from the paragraph the photo follows
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface ScorecardRow {
  label: string;
  score: string;
}

export interface BlogPost {
  slug: string;
  image: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  content: string;
  locations?: BlogPostLocation[];
  authorNote?: string;
  imageCredit?: { text: string; url: string };
  stamp?: { place: string; date?: string }; // date defaults to the month the post went up
  marginNotes?: MarginNote[];
  photos?: PostPhoto[];
  scorecard?: ScorecardRow[];
}

export const posts: BlogPost[] = [
  {
    slug: "kashi-vishwanath-where-divinity-meets-the-dust",
    image: kashi,
    category: "Culture",
    title: "Kashi Vishwanath: Where Divinity Meets the Dust",
    excerpt:
      "There are places on this earth that don't just move you — they unmake you, quietly, and put you back together differently. Varanasi is one of them. Kashi Vishwanath is its beating heart.",
    date: "Mar 10, 2026",
    readTime: "7 min read",
    locations: [{ name: "Kashi Vishwanath, Varanasi", lat: 25.3109, lng: 83.0107 }],
    authorNote: "— written with wet shoes, somewhere on the ghats.",
    stamp: { place: "Varanasi" },
    marginNotes: [
      { on: "It is simple — dal, rice, a sabzi", text: "simple food. still thinking about it." },
    ],
    scorecard: [
      { label: "Lanes", score: "two people wide, sideways" },
      { label: "Bhog", score: "impossible to copy at home" },
      { label: "Coming back", score: "inevitable" },
    ],
    content: `There are places on this earth that don't just move you — they unmake you, quietly, and put you back together differently. Varanasi is one of them. Kashi Vishwanath is its beating heart.

The city hits you before you even arrive. Somewhere on the approach — whether by train, by road, or by boat on the Ganga — the air changes. It becomes heavier, thicker, laced with the smell of incense and marigold and river clay. There's a feeling that something is asking you to slow down, not as a suggestion but as a quiet command. You lower your voice without knowing why.

The narrow lanes leading to the temple are unlike anything else in the world. They're not streets so much as arteries — ancient, winding, barely wide enough for two people to pass each other if they turn sideways. The walls on either side are close enough to touch with both arms outstretched. Every few steps, a small shrine appears — a painted Ganesh, a brass lamp burning in a niche in the stone, a vendor with a basket of bilva leaves and flowers for the offering. The lane smells of sandalwood and something older, something that has been burning for centuries without interruption.

And then, without warning, you are there.

The first sight of the temple spires — the shikhara rising gold against the sky — does something to your chest that is difficult to explain in ordinary language. It isn't excitement exactly. It's closer to recognition, as though something deep inside you remembers this place even if your waking mind does not. The gold is blinding in the afternoon sun, almost aggressive in its brilliance, and yet the overall atmosphere is one of extraordinary stillness.

Inside the temple complex, after the security check, after removing your footwear and feeling the cool stone beneath your feet, the crowd thins slightly and the noise of the lanes drops away. People move here differently — slower, quieter, with a kind of purposeful reverence. You can hear the chanting clearly now. It rises and falls in a rhythm that feels like a heartbeat, steady and ancient, and it fills the space between your thoughts until there is nothing left but the sound.

Standing before the Jyotirlinga — the sacred Shivling of Kashi Vishwanath — is an experience that resists description. The air in that inner sanctum is warm and dense with the fragrance of rudraksha and camphor and fresh flowers pressed close. Priests move with a practiced grace, conducting rituals that have been performed in this exact spot, in this exact way, for over a thousand years. When you close your eyes in that moment, the world outside — the noise, the news, the weight of ordinary days — becomes genuinely impossible to imagine. It is as if the temple exists slightly outside of time, or rather, as if it is the only real point and everything else is the distraction.

There is a calmness there that is not passive. It is alive. It pulses. It asks nothing of you but your presence, and in return it gives you something you didn't know you were missing — the rare and complete sense that you are exactly where you are supposed to be.

No trip to Kashi Vishwanath is whole without stepping into the Annapurna temple, which stands just behind the main mandir, close enough that you pass from one sacred space into another in just a few steps. Annapurna, the goddess of nourishment, is worshipped here with a devotion that feels entirely different from the awe of Vishwanath — it is warmer, more maternal, like walking from a magnificent palace into someone's grandmother's kitchen.

The bhog served at Annapurna Devi's temple is something you will think about long after you have left Varanasi. It is simple — dal, rice, a sabzi, sometimes a halwa — but the taste is unlike anything you can replicate at home, no matter how carefully you follow the same recipe. There is a phrase people use when they describe food offered and cooked with devotion: it has the blessing in it. You understand exactly what they mean the moment the first spoonful reaches you. It is warm and deeply satisfying in a way that goes past hunger. It fills something that isn't the stomach.

You eat on the temple premises, seated on the floor, and around you are pilgrims who have travelled from every corner of the country — from Tamil Nadu, from Bengal, from Rajasthan, from the hills of Uttarakhand. Everyone eats the same bhog. Everyone has the same quiet look of contentment on their face. In that moment, sitting on cool stone with a leaf plate in your hands and the faint sound of bells and chanting drifting across from the main temple, the divisions that structure ordinary life — age, language, region, income — dissolve completely. There is only the food, and the gratitude, and the silence that feels like a conversation.

Varanasi will not let you leave unchanged. The city is too old, too layered, too honest for that. It holds life and death and the Ganga in the same outstretched hands, without apology, without softening the edges. But Kashi Vishwanath, at the center of it all, holds something else — a stillness that the outside world cannot touch, a divinity that doesn't announce itself loudly but simply is, steady and absolute, waiting for you every single time you return.

And you will return. Everyone does.`,
  },
  {
    slug: "amritsar-golden-temple-positivity-prasad-and-royal-punjab",
    image: amritsar, // Replace with actual Amritsar/Golden Temple image when available
    category: "Culture",
    title: "Amritsar: The Golden Glow That Pulls You In",
    excerpt:
      "Stepping into Amritsar feels like entering a living kingdom of warmth, equality, and divine sweetness. From my first awkward visit to the Golden Temple to the unforgettable malai lassi, this city leaves a royal imprint on your soul.",
    date: "Apr 09, 2026",
    readTime: "8 min read",
    locations: [{ name: "Golden Temple, Amritsar", lat: 31.62, lng: 74.8765 }],
    authorNote: "— written still tasting the malai lassi.",
    stamp: { place: "Amritsar" },
    marginNotes: [
      { on: "going back for seconds", text: "(and sometimes thirds)" },
      { on: "a full meal in a glass", text: "drink it? you scoop it." },
    ],
    scorecard: [
      { label: "Scarf", score: "tied awkwardly" },
      { label: "Kada prasad", score: "seconds, sometimes thirds" },
      { label: "Malai lassi", score: "technically a meal" },
    ],
    content: `There are cities that impress you. And then there’s Amritsar — a place where you feel royalty the moment you step in.

  Punjab’s spirit hits you instantly. The air feels cleaner, the roads wider and better maintained, the architecture grand yet graceful, and the culture so vibrant that you don’t just observe it — you want to dive in and become part of it. The people carry themselves with a natural pride and warmth. Even the women have a graceful confidence that adds to the charm of the city. There’s an unmistakable regal energy in Amritsar that makes you sit up straighter and smile wider.

  But nothing prepares you for the Golden Temple.

  My first experience was honestly quite funny. I reached the entrance, completely unaware of the customs, and was gently stopped by a sevadar who pointed to my bare head with a kind smile. Someone immediately handed me an orange scarf. I tied it awkwardly and stepped inside, feeling a little embarrassed but mostly curious.

  The moment I crossed the threshold, everything changed.

  A wave of pure positivity washed over me from the very first step. The air itself feels lighter, calmer, and filled with an almost tangible sense of peace. The Golden Temple (Sri Harmandir Sahib) glistens in the middle of the sacred sarovar, its reflection shimmering in the water like a divine dream. You instantly understand why people say it’s not just a gurudwara — it’s a living embodiment of humility, devotion, and love.

  The positivity here is addictive. You want to get twirled in it, stay wrapped in it for hours. Whether it’s the soft kirtan playing continuously, the devotees doing parikrama around the temple, or the gentle sound of water, everything invites you to slow down and breathe.

  The food experiences are unforgettable.

  The kada prasad is pure divine pleasure. That warm, ghee-drenched, melt-in-your-mouth halwa is served with so much love that the first spoonful feels almost sacred. It’s rich, sweet, and deeply satisfying — the kind of taste that stays with you long after you’ve left. I found myself going back for seconds (and sometimes thirds) every single time.

  Then there’s the Langar. Sitting on the floor with thousands of other people, shoulder to shoulder, eating the same simple meal — dal, roti, rice, and sabzi — is a powerful experience. No VIP treatment, no special plates for anyone. Everyone is equal here. That sense of equality and brotherhood in the langar hall is something I wish the outside world practiced more. The food tastes even better because it’s cooked and served with devotion. Langar quickly becomes second nature — you finish one meal and already start looking forward to the next one.

  The interiors of the Golden Temple deserve an entire post of their own. The intricate gold work, the beautiful marble inlay, the mirror work, and the sheer serenity inside the sanctum sanctorum create an atmosphere that is both grand and deeply intimate at the same time.

  When you finally step out after hours of peace, you’re gently thrown back into the lively energy of the city. The bustling bazaar right outside is a riot of colors, sounds, and smells — phulkari dupattas, juttis, dry fruits, fresh juices, and every kind of souvenir you can imagine.

  But the absolute star of the exit experience is the massive tumbler of Malai Peda Lassi they serve in the shops around the temple. It’s not just lassi — it’s a full meal in a glass. A thick, creamy layer of malai almost a centimeter thick sits on top of the sweetest, densest lassi you’ve ever had. The first sip (or rather, first scoop) is pure indulgence. Cold, rich, and utterly satisfying after a long day of walking and soaking in the spiritual energy.

  Amritsar didn’t just show me a holy place. It showed me a way of living — where devotion, equality, delicious food, and warm hospitality come together effortlessly.

  I left the city with a full heart, a slightly fuller stomach, and a deep respect for Punjab’s royal soul.

  If you ever go, remember these three things:
  - Cover your head with humility.
  - Eat the prasad and langar with gratitude.
  - Don’t miss that giant malai lassi on your way out.

  Waheguru Ji Ka Khalsa, Waheguru Ji Ki Fateh.

  Amritsar, I’ll be back soon.`,
  },
  {
    slug: "lotus-temple-delhi-silence-amidst-chaos",
    image: delhi,
    category: "Travel",
    title: "Lotus Temple: Silence in the Middle of Chaos",
    excerpt:
      "A chaotic 4 a.m. arrival in Delhi, the search for a washroom, roaring bikers in the dark, and then — an hour of absolute silence inside the Lotus Temple that changes everything.",
    date: "Apr 04, 2026",
    readTime: "6 min read",
    locations: [{ name: "Lotus Temple, Delhi", lat: 28.5535, lng: 77.2588 }],
    authorNote: "— written at 4 a.m., still slightly chaotic.",
    stamp: { place: "Delhi", date: "Apr 2019" },
    marginNotes: [
      { on: "finding a public washroom", text: "the real first attraction" },
      { on: "It turned out to be almost an hour", text: "lost track. happily." },
    ],
    scorecard: [
      { label: "Sleep", score: "none" },
      { label: "Washroom queue", score: "very long" },
      { label: "Silence", score: "almost one full hour" },
    ],
    content: `The 4th of April didn’t start like a peaceful travel day. It started at 4 a.m. in complete chaos.

  We had just arrived in Delhi as part of our North India bus tour, and the bus terminus was already alive — crowded, noisy, and slightly overwhelming. At that hour, one thing became very clear very quickly: finding a public washroom was going to be a task. A long queue had already formed, and there wasn’t much choice but to wait it out.

  Somewhere in the middle of that exhaustion, something unexpected broke the monotony. A group of bikers tore through the road nearby, engines roaring in the quiet of the early morning. The sound of their exhausts echoed through the half-sleeping city, and for a moment, at 4 a.m., it actually felt energizing. It was chaotic, loud, and weirdly motivating at the same time.

  As the morning finally set in, we made our way to the Lotus Temple.

  I didn’t expect much. I assumed it would be like any other mandir — something similar to a Krishna or Buddha temple that’s famous more for its location than its experience. But the moment you step inside, that assumption falls apart.

  The process itself is different. Footwear isn’t allowed, which is normal, but instead of a standard stand, you’re given a bag to carry your slippers. You deposit them outside and walk in quietly. No rush, no pushing.

  And then the silence hits you.

  The Lotus Temple isn’t really a traditional mandir. It’s more of a meditation space. There are no rituals, no loud chants, no distractions. Just stillness. A kind of silence that feels almost physical.

  I sat there for what felt like a few minutes. It turned out to be almost an hour.

  There’s something about that space — the calmness doesn’t feel forced, it just exists. Naturally. You don’t have to try to be peaceful; it just happens.

  Stepping outside felt like switching realities.

  The crowd had multiplied. Long queues stretched across the gardens, wrapping around the entire complex. Even after crossing multiple lines, the number of people waiting to get in just kept increasing. The contrast between the inside and the outside couldn’t have been sharper.

  After that, breakfast felt simple but perfect. Chapatis and chana sabzi — nothing fancy, nothing elaborate. But after a sleepless night and constant travel, it felt like exactly what was needed. Sometimes food doesn’t need complexity, just timing.

  Delhi as a city is strange in the best way. It’s chaotic, messy, and overwhelming at times, but it has a pull you can’t ignore. There’s a raw, old-world energy to it — something more rooted and real compared to polished, modern cities.

  The day continued after that. More places, more movement, more noise.

  But that one hour inside the Lotus Temple stayed.

  Sometimes, a place doesn’t impress you with grandeur. It just shows you what silence actually feels like.

  And that’s enough.`,
  },
  {
    slug: "agra-taj-mahal-expectation-vs-reality",
    image: taj, // make sure to import: import taj from "@/assets/taj.jpg";
    category: "Travel",
    title: "Agra: Expectation vs Reality at the Taj",
    excerpt:
      "I went to the Taj Mahal expecting nothing more than a checkbox. What I got instead was something slower, quieter—and far more real than the hype suggests.",
    date: "Apr 05, 2026",
    readTime: "7 min read",
    locations: [{ name: "Taj Mahal, Agra", lat: 27.1751, lng: 78.0421 }],
    authorNote: "— written somewhat less cynical than I arrived.",
    stamp: { place: "Agra", date: "Apr 2019" },
    marginNotes: [
      { on: "half-walking, half-hopping", text: "hot. hot. hot. hot." },
      { on: "we had been scammed", text: "(we had not)" },
    ],
    scorecard: [
      { label: "Expectations", score: "zero" },
      { label: "Feet", score: "lightly toasted" },
      { label: "Photographer", score: "lost, then found" },
      { label: "The Taj", score: "quietly wins" },
    ],
    content: `If Taj Mahal had a reputation to live up to, I wasn’t buying into it—at least not at first.

  Coming straight from Delhi, I was already overstimulated. Too much travel, too many places, too many “must-see” spots. The Taj, for me, was just another checkbox. Overhyped, over-photographed, over-discussed. I was curious, sure—but not excited.

  That changed slowly.

  We reached Agra the same way we had been traveling through most of North India—bus terminals, short halts, and one-night stays. No luxury hotels, no elaborate plans. Just movement. Agra, for us, wasn’t a destination—it was a pause between destinations.

  The morning started simply: muri and ghugni. Nothing fancy, just enough to get going. Around me, there was a different kind of energy though. First-timers like me were trying to act casual, while the veterans—my Nana and Nani included—were already hyping it up like they knew something we didn’t.

  Then came the part I didn’t expect: the process.

  Security at the Taj isn’t casual. It’s layered. Bags, cameras, even small items—everything is checked, restricted, or regulated. You don’t just “walk in.” You pass through systems. It almost builds a sense of anticipation whether you want it or not.

  And then, the gates.

  There’s that first entry—functional, administrative. But the second one? That’s where it hits. You walk through a relatively smaller gateway, and suddenly the frame opens up. The garden stretches out, and at the far end, perfectly centered, stands the Taj.

  At that distance, it’s almost unreal. Minimal. Isolated. Like the world around it has been intentionally erased.

  Walking toward it was a different story—literally. The stone pathway was scorching. Mid-April sun, no mercy. I was half-walking, half-hopping just to keep moving. It was only when I reached the marble platform that things settled down. The temperature dropped slightly, shadows helped, and the white marble underfoot felt almost relieving.

  That contrast—burning stone to cool marble—sticks with you.

  As you circle around the complex, Yamuna River quietly runs alongside. I had my own assumptions about it, mostly shaped by headlines and images. But seeing it in person was different. Not pristine, not perfect—but not as bad as I had imagined either. It’s one of those things you can’t outsource your opinion on.

  Inside the main structure, access is usually restricted, especially near the actual tomb of Mumtaz Mahal. But that day was different—free entry, special access. Timing worked in our favor.

  Stepping inside felt like entering a completely different environment. Cooler by at least 10–15 degrees. Dimmer. Quieter. The air carried a faint smell of roses. It didn’t feel like a monument anymore—it felt enclosed, almost sacred. Controlled.

  For a place I didn’t expect much from, that moment shifted something.

  After that, things went back to being… typical.

  Photos were mandatory—the classic forced perspective shots where you “hold” the Taj between your fingers. You can’t escape that ritual. Then came the local photographers promising instant prints. We went for it, obviously.

  And then the guy disappeared.

  For a while, it genuinely felt like we had been scammed. No sign of him, no direction, nothing. After asking around, we found out his shop was tucked behind some alley. Not exactly intuitive. Eventually, we tracked him down, got the photos, and closed that chapter.

  No drama—just unnecessary friction.

  I wrapped up the experience the simplest way possible: ice cream, standing somewhere outside, letting it all settle.

  The strange part?

  I went in expecting nothing. I came out… not amazed, not overwhelmed—but quietly impressed.

  The Taj doesn’t hit you all at once. It builds. Slowly. And if you give it enough time, it gets to you.`,
  },
  {
    slug: "dehradun-fog-mountains-and-the-birth-of-a-dream",
    image: dehradun, // Replace with actual Dehradun image import when available
    category: "Nature",
    title:
      "Dehradun: Foggy Mountains, a Temple Prasad, and the Tiger That Changed Everything",
    excerpt:
      "In 2019, a simple trip to Dehradun quietly rewired something deep inside me. Between misty mountain roads, morning prasad at Mata Rani Mandir, and the roar of a biker gang on the snake trails, I met my first Triumph Tiger — and a dream was born.",
    date: "Apr 08, 2026",
    readTime: "8 min read",
    locations: [{ name: "Dehradun, Uttarakhand", lat: 30.3165, lng: 78.0322 }],
    authorNote: "— written years later, still thinking about that Tiger.",
    stamp: { place: "Dehradun", date: "2019" },
    marginNotes: [
      { on: "one bike stood out instantly", text: "this one. this is the one." },
    ],
    scorecard: [
      { label: "Visibility", score: "a few metres" },
      { label: "Prasad", score: "warm" },
      { label: "Dreams born", score: "1" },
    ],
    content: `In 2019, I went to Dehradun for what I thought would be an ordinary trip. I came back carrying a dream that still rides with me.

  The city welcomed me with that special Himalayan foothills air — crisp, slightly sweet with pine, and carrying the promise of mountains just beyond the horizon. But it wasn’t the city itself that shifted something in me. It was the road that climbs out of it.

  The foggy mountain drives hit differently. Early mornings, when the mist hangs so thick that the world feels wrapped in cotton wool, every curve feels like a gentle revelation. The road winds upward through dense forests, the kind where trees lean in like old friends sharing secrets. Visibility drops to a few meters, headlights cut soft tunnels through the white, and the only sound is the low hum of the engine and the occasional call of a bird you can’t see. There’s a stillness there that forces you to slow down, to breathe deeper, to actually be present. Something inside me switched during those drives — a quiet realization that life feels more alive when you’re moving through nature rather than past it.

  One particular morning stays etched in memory. I had planned to visit the Mata Rani Mandir, a serene temple tucked away in the hills near Dehradun. The air was cool and damp as I climbed the steps. Inside, the temple felt warm and alive with the soft glow of diyas and the gentle fragrance of incense and fresh flowers. The priest offered me prasad — warm halwa and some fruits — with a smile that felt like a blessing itself. Eating that simple prasad cross-legged on the cool marble floor, surrounded by the soft chanting and the early light filtering through, filled me with a deep sense of peace. It wasn’t just food; it carried that quiet maternal grace only temple prasad seems to hold.

  After the darshan, I stepped outside to get some fresh air. The mist had lifted just enough to reveal the winding mountain road below — the famous “snake trails” that twist and turn through the hills like a living serpent. And then I heard it: the unmistakable deep, throaty rumble of motorcycles in formation.

  A biker gang was riding up the trail, their machines slicing through the remaining fog with precision and power. Helmets, jackets, and that unmistakable camaraderie of people who chase horizons together. Among them, one bike stood out instantly — a sleek, powerful Triumph Tiger. Its adventure styling, the commanding presence, the way it devoured the curves with effortless confidence... I had never seen one in real life before. Time slowed down as it passed. The rider gave a small nod, the kind road brothers share, and in that single moment, everything clicked.

  That was the exact instant my dream was born.

  From that foggy morning in Dehradun, the desire to own a proper tourer — a motorcycle built for long roads, mountain passes, and endless adventures — took root deep in my soul. The Tiger wasn’t just a machine; it represented freedom, capability, and the spirit of exploration that the Himalayas quietly demand from you. I stood there long after the gang had disappeared around the next bend, the sound of their engines fading into the mist, feeling a new chapter quietly opening inside me.

  Dehradun itself is a beautiful blend of old and new — colonial-era buildings standing shoulder to shoulder with bustling markets, the distant silhouette of the mountains always calling. But for me, that 2019 visit became much more than a vacation. It became the place where divinity (in the form of Mata Rani’s quiet blessings), nature (in those mystical foggy drives), and raw adventure (the biker gang on the snake trails) collided perfectly.

  Years later, every time I see a Triumph Tiger or any capable tourer, my mind drifts back to that temple morning, the taste of warm prasad still lingering, the cool mountain air on my face, and the roar of engines echoing through the mist.

  Some places don’t just give you memories. They plant dreams that keep growing.

  Dehradun, thank you for switching something on in me that has never switched off.

  If you ever find yourself in the foothills of Uttarakhand, take the mountain roads at dawn. Visit a temple. Have the prasad slowly. And keep your eyes open — you never know what might ride past and change the direction of your life forever.`,
  },
  {
    slug: "adi-kailash-tungnath-shivas-call-misty-treks-and-quiet-fire",
    image: adikailash,
    category: "Nature",
    title: "Adi Kailash & Tungnath: Shiva’s Quiet Call After All These Years",
    excerpt:
      "Years later, the call returns — not loud, not dramatic, but steady and undeniable. A journey to Adi Kailash and Tungnath, fueled by the calm, deep hype I felt trekking through Gurdum and Myanbhanjang. This is the kind of pull that fills you completely and still leaves you wanting more.",
    date: "Jun 15, 2026",
    readTime: "9 min read",
    locations: [
      { name: "Adi Kailash, Uttarakhand", lat: 30.2333, lng: 80.65, planned: true },
      { name: "Tungnath, Uttarakhand", lat: 30.4869, lng: 79.2167, planned: true },
    ],
    authorNote: "— written with legs that haven't forgiven me yet.",
    stamp: { place: "Adi Kailash", date: "Someday" },
    marginNotes: [
      { on: "This isn’t just another checkbox", text: "still calling" },
    ],
    content: `There are callings that arrive like thunder. And then there is Shiva’s call — quiet, persistent, returning after years of silence, astonishing you every single time it surfaces.

  Recently, that familiar pull has grown stronger. After all these years of travel, of chasing mountains, temples, and inner stillness, the call to Adi Kailash and Tungnath has returned. It doesn’t shout. It doesn’t create restless excitement. It simply sits in the chest like a deep, steady flame — warm, certain, and impossible to ignore.

  What astonishes me most is how it always finds me when I least expect it, yet exactly when I need it.

  The recent treks in Gurdum and Myanbhanjang lit something inside that had been waiting. Those paths weren’t just physical walks — they were preparation. The trails wound through mist-laden forests, rhododendron slopes, and high meadows where the air itself felt sacred. Every step carried a different quality of presence. The kind of trekking where your breath syncs with the mountain, where silence between thoughts stretches longer, and where the body works hard but the mind grows strangely quiet.

  That experience gave me a new kind of hype — not the jumpy, restless kind that fades quickly. This was calm, controlled, and deeply nourishing. The kind that fills you from within, makes you feel whole, and yet leaves a gentle hunger for more. A peaceful urgency. A soul-level readiness.

  And now that readiness points toward Adi Kailash — the original abode of Shiva, far more remote and raw than its more famous counterpart. I can already picture the high-altitude landscapes, the barren beauty of the Kailash Parvat region in Uttarakhand, the sacred lakes, and the ancient trails that have carried pilgrims for centuries. There’s something profoundly humbling about approaching a place considered Shiva’s home. The air gets thinner, the world quieter, and whatever is unnecessary inside you starts falling away with every step.

  Tungnath, too, keeps appearing in my thoughts — the highest Shiva temple in the world, perched at over 3,680 meters. The trek to Tungnath through the Chandanshila meadows is legendary for good reason. I remember hearing stories of the temple opening only for a few months a year, of the raw power of the place, and of how the surrounding Himalayan panorama makes you feel beautifully small.

  The combination feels perfect. Adi Kailash for the deeper, more remote connection. Tungnath for that dramatic high-altitude darshan. Both calling to the same inner longing.

  I find myself thinking about the small rituals that will define the journey — carrying a small rudraksha, offering whatever feels right at the moment, sitting in silence near the temple, letting the wind and the altitude do their work. I think about the early morning starts, the cold mountain air filling my lungs, the sound of trekking poles on rocky paths, and the slow, steady heartbeat of devotion that grows stronger with every meter gained.

  This isn’t just another checkbox on a travel list. This feels like answering a long-standing invitation.

  The trekking experience I gathered recently in Gurdum and Myanbhanjang has prepared me in ways I couldn’t have planned. It taught me how to walk with presence rather than rush. It showed me how the mountains reward patience and quiet determination. And most importantly, it left me with that rare feeling — full, yet hungry for more. The perfect state for a Shiva yatra.

  I can’t wait to stand there, wherever the trails lead, and feel that ancient stillness again. To let the call that has astonished me for years finally meet its destination, even if only for a brief while.

  Shiva has always been patient. And so, I prepare — not with frenzy, but with the same calm, controlled fire that these recent mountains kindled in me.

  The trails are waiting. The temples are waiting. And something deeper is waiting too.

  I’ll see you soon, Adi Kailash. I’ll see you soon, Tungnath.

  Om Namah Shivaya.`,
  },
  {
    slug: "nepal-thunder-fog-and-the-sunglasses-i-still-miss",
    image: nepal,
    category: "Travel",
    title: "Nepal: Thunder, Fog, and the Sunglasses I Still Miss",
    excerpt:
      "We were supposed to trek from Manebhanjang to Sandakphu. We took a detour instead, and it became my first trip abroad: a monastery lost in fog, a thunderstorm that chased six of us down a hill, and a pair of sunglasses I still think about.",
    date: "Dec 18, 2026",
    readTime: "5 min read",
    locations: [
      { name: "Chitrey Monastery", lat: 26.9903, lng: 88.1121 },
      { name: "Tumling, Nepal", lat: 27.0314, lng: 88.069 },
      { name: "Meghma", lat: 27.0234, lng: 88.0835 },
    ],
    authorNote: "— written without sunglasses.",
    stamp: { place: "Nepal", date: "Apr 2026" },
    photos: [
      {
        after: "And that is how I took my first international trip",
        src: nepalGroup,
        alt: "Selfie of the six of us with backpacks on a railway platform, beside a red train",
        caption: "the same six, before any of it",
        width: 1100,
        height: 825,
      },
      {
        after: "There were prayer wheels up there",
        src: nepalBench,
        alt: "Four of us silhouetted under a tin-roofed shelter on a hilltop, swallowed by thick fog",
        caption: "the banger. photo by Prastab",
        width: 1100,
        height: 619,
      },
      {
        after: "I still remember you, my sunglasses",
        src: nepalSunglasses,
        alt: "My green-framed sunglasses resting on a marble table",
        caption: "in loving memory",
        width: 960,
        height: 645,
      },
      {
        after: "My favourite was a tiny white and ginger kitten",
        src: nepalKitten,
        alt: "A small white and ginger kitten sitting on a wooden shelf",
        caption: "the friend who owned the place",
        width: 619,
        height: 583,
      },
    ],
    marginNotes: [
      { on: "for once we planned it properly", text: "yes, we can plan" },
      { on: "To this day, nobody knows whose number", text: "whose number IS it" },
      { on: "For the longest time I couldn’t remember", text: "(it’s Chitrey. I checked.)" },
      { on: "Somewhere in that hustle", text: "RIP" },
      { on: "By the time I came back down it was fully drenched", text: "sorry, Rick da" },
      { on: "My favourite was a tiny white and ginger kitten", text: "best friend of the trip" },
    ],
    scorecard: [
      { label: "Detours", score: "1, fully planned" },
      { label: "Checkposts", score: "3" },
      { label: "Jeep", score: "all noise, somehow enough" },
      { label: "Sunglasses", score: "lost to the mountain" },
      { label: "Rick da’s jacket", score: "drenched" },
      { label: "New friends", score: "kittens, one dog" },
    ],
    content: `Gurdum was supposed to be the warm-up.

  The original idea was simple. From Gurdum we would get to Manebhanjang and take the trekking route up to Sandakphu, the way most people do. But we had a better idea, and for once we planned it properly: a detour through the offbeat places, the ones nobody had put on any list.

  And that is how I took my first international trip. Nepal. Same trip as Gurdum, same lot as the rafting: Sangram, Prastab, Sagnik, Souvick and Subham.

  Getting in was its own adventure. There were three checkposts, and my god, the documents. Apparently seeing your face is not proof enough of who you are. Your whole identity has to be on paper, and preferably on more than one paper.

  The first checkpost went fine, somehow, on a mix of broken Hindi, Bengali and a bit of the local language. I think the adrenaline was pumping harder than the lack of oxygen up there.

  At the second and third, our driver was the only one who understood a word anyone was saying, so he turned into our translator, and his entire vocabulary was: “Aadhaar, Aadhaar, give your Aadhaar!” Subham, meanwhile, was cracking jokes the whole way through, and at one point he handed over a random phone number. To this day, nobody knows whose number it is.

  About that driver. He was a cranky old uncle who drove an old jeep, something between a jeep and a Tata Sumo, that made far more noise than it had power. He kept hurrying us to the next spot before any place had a chance to sink in. I still don’t understand how that machine climbed the angles on the way to Sandakphu. But I will say this for him: the best part of the whole trip was the road he took us on, winding along the ridge through the clouds.

  It was a thin grey ribbon laid along the top of the ridge, barely wider than the jeep, with forest falling away on one side. Clouds poured over the hills like they were spilling from somewhere higher up, and the slopes below went from green to grey to gone. Every bend opened up a new valley, and half the time the cloud closed it again before we had finished looking.

  Our first stop was the monastery at Chitrey, wrapped in fog. For the longest time I couldn’t remember its name. In my head it has always been the thunder temple, and by the end of this you will understand why.

  Our driver dropped us off and left, and the last ten or fifteen minutes up to the spot were on our own legs. The climb was no joke. But the weather was doing something I had never seen before. One moment the sky was completely clear. The next, we were standing inside the clouds, deep grey ones, and they were thundering. Not somewhere above us. Around us.

  It was absolutely breathtaking, in both senses of the word. The view took my breath, and the climb took whatever was left.

  Chitrey came out of the fog one piece at a time. First a row of white stupas, lined up as if they were waiting for someone. Then prayer flags, whipping in the wind, their colours washed pale by the cloud. Then a long mani wall painted with big, bright letters. And then, above all of it, a huge statue with its hands folded, sitting perfectly calm in the middle of the weather.

  There were prayer wheels up there too, big golden ones, standing against a wall painted with rows and rows of Buddhas. We spun them. I was busy clicking photos of everything. And Prastab, without any fuss, clicked an absolute banger.

  Then came the surprise. Rain, with the thunder for company.

  We ran. Properly ran, for our lives. I had grown my hair out by then, and it was all over my face, so I was running half blind through the fog and the rain.

  Somewhere in that hustle, I lost my sunglasses.

  We all got completely soaked. And then I went back out into it, all the way up again, to look for them. In Rick da’s jacket. Rick da is like a big brother to me, and he had lent me that jacket for the trip. By the time I came back down it was fully drenched, and I still didn’t have my sunglasses.

  I still remember you, my sunglasses. Wherever you are now, I hope the view is good.

  Nonetheless, the mountain made it up to me. From Chitrey to Tumling to Meghma, the route from Manebhanjang towards Sandakphu was full of rhododendrons, bright against all that grey, with white flowers everywhere in between, as if someone had decorated the whole ridge just before we arrived.

  Food up there was raw Wai Wai, crunched straight out of the packet, and tea. After a day like that, it was a feast.

  And all along the way, we made friends. Kittens, mostly, and one dog. My favourite was a tiny white and ginger kitten who sat on a wooden shelf, between a steel flask and a pile of packets, like it owned the place.

  You would think a first trip abroad would come with an airport and a boarding pass. Mine came with three checkposts, a jeep that was mostly noise, a thunderstorm, and five friends running through the rain beside me.

  I lost a pair of sunglasses up there. I think I came out ahead. Rick da’s jacket might disagree.`,
  },
  {
    slug: "teesta-rafting-six-captains-and-one-torn-pair-of-pants",
    image: teesta,
    category: "Nature",
    title: "Teesta: Six Captains and One Torn Pair of Pants",
    excerpt:
      "The trip was over, the train was at night, and we had a few empty hours to kill. So six of us, none of whom had ever been rafting, bargained our way onto the Teesta. I came back soaked, happy, and badly ventilated.",
    date: "Dec 14, 2026",
    readTime: "6 min read",
    locations: [{ name: "Teesta River, Sikkim border", lat: 27.0901, lng: 88.4577 }],
    authorNote: "— written in a different pair of pants.",
    stamp: { place: "Teesta", date: "Apr 2026" },
    photos: [
      {
        after: "The price started at 9,000",
        src: teestaDeal,
        alt: "A friend in sunglasses giving two thumbs up beside a jeep",
        caption: "6,000. deal.",
        width: 790,
        height: 990,
      },
      {
        after: "as far as I could tell, six captains",
        src: teestaRaft,
        alt: "Friends in life jackets laughing and posing on a blue raft in the Teesta, with the raft master in yellow rowing at the back",
        caption: "the one in yellow knew what he was doing",
        width: 1100,
        height: 758,
      },
      {
        after: "The Teesta does not have just one mood",
        src: teestaSelfie,
        alt: "Selfie of the group in life jackets on the raft, making peace signs, with the river behind them",
        caption: "mid-river, zero worries",
        width: 1100,
        height: 825,
      },
    ],
    marginNotes: [
      { on: "lost it completely", text: "(I know. I know.)" },
      { on: "you would never have guessed it", text: "our finest hour, honestly" },
      { on: "as far as I could tell, six captains", text: "who was steering?" },
      { on: "Six captains, and suddenly nobody", text: "Lal, you missed this" },
      { on: "My god, it was cold", text: "TOES." },
      { on: "My pants, however, did not make it", text: "rest in peace" },
    ],
    scorecard: [
      { label: "Plans made", score: "0" },
      { label: "Price", score: "9,000 down to 6,000" },
      { label: "Captains", score: "6" },
      { label: "Water", score: "toe-curling" },
      { label: "Raft master", score: "undefeated" },
      { label: "Pants", score: "did not survive" },
    ],
    content: `The trip was supposed to be over.

  It was the last day of our Darjeeling trip, in April, and all we had left to do was come down to NJP and board our train. But the train was at night, and that left us with six to eight empty hours. Sensible people would have found somewhere to sit. We went and found a river.

  Nobody had planned it. Rafting was not on a single person’s list. I like to think it was God’s plan, and we just happened to be free.

  My ears were the first to object. They were popping so hard from the altitude that I thought my eardrums were going to leave without me. Not that anyone would have noticed. Sangram, Subham, me, everyone was hyped up, and Souvick was absolutely buzzing.

  Then two Ninja 500s went cruising down the road, and Souvick and Sagnik lost it completely. I asked them what was so great about it. They said it might be common for me, but for them it was absolutely new. And that shut me up, in a good way. I am the same person who saw one Triumph Tiger in the fog in 2019 and never recovered. I had no right to ask that question.

  Then came the most intense part of the day, which was not the river. It was the bargaining.

  The price started at 9,000 for the six of us. Then it was 8,000. Then it was 6,000. Not one of us had ever been rafting before, but you would never have guessed it from the way we negotiated.

  With that battle won, we got back in the cars and drove upstream to where we would start. And there, for a moment, everything went quiet. The Teesta was right in front of us, with Sikkim on the other side. It was so peaceful that you could almost forget we had come there to jump on it and scream.

  We picked the longer ride, the full one hour. None of us had done this before, and if we were going to do it, we were going to do it properly. Life jackets on. Lovely photos, obviously. And our driver turned out to be the hero of the day, because he had a GoPro. Just like that, we were vloggers.

  And then we were on the water, and it was completely unreal.

  There were six of us on that raft and, as far as I could tell, six captains. Everyone was laughing. Everyone was shouting. We had also arranged for a photographer to shoot us from vantage points along the way, so in between the laughing and the shouting, everyone was posing. Our raft master, the only real captain on board, had us switch positions so that everybody got their turn to enjoy it. I loved that.

  The Teesta does not have just one mood. In some places it was violent, and in some places it was so calm you could finally look around and take in the view. You had to be on your toes the whole time. The waves were real, the depth was real, and somewhere in the middle of it I realised I was not thinking about anything else at all.

  Then, on the last stretch, the raft master asked if anyone wanted to take a dip in the river.

  Six captains, and suddenly nobody was in charge.

  So I went first. No plan, completely random. How many times in your life does somebody offer you the Teesta? I took one lunge and I was in.

  My god, it was cold. Toes-curling-up cold. Sangram and Prastab saw me in there and, for reasons I respect deeply, decided to join. So there we were, the three of us, holding on to the raft for our lives and somehow also just chilling. Sagnik was making videos of the whole thing, so there is evidence.

  Getting in was my decision. Getting out was the raft master’s.

  I am 94 kilos. Please keep that number in mind. He took hold of my shoulders and yanked me back up onto that raft as if I were somebody’s wet towel. I still don’t understand the physics of it. I have never been so impressed and so humbled in the same second.

  My pants, however, did not make it. There was a hole in them. A big one. Everybody saw it, everybody laughed, and I laughed right along with them, because there is no dignified way to stand next to your friends with that much ventilation.

  We ended it with photos, the whole group together with the raft master, grinning like we had won something.

  I keep thinking about how easily it might not have happened. If the train had been earlier. If one person had said they were tired. All we were supposed to do that day was wait. And instead, one of the loveliest parts of the whole trip was hiding in the gap before a night train.

  I had gone to Darjeeling for the mountains. The river was a gift, and we got it for 3,000 less.`,
  },
  {
    slug: "bolpur-shantiniketan-cold-noodles-and-a-full-heart",
    image: bolpur, // Wikimedia photo, not from the trip. If you swap in your own, delete imageCredit below.
    imageCredit: {
      text: "Sonajhuri Forest, Bolpur. Photo: Arky1993, CC BY-SA 4.0 (resized)",
      url: "https://commons.wikimedia.org/wiki/File:Sonajhuri_Forest_in_Bolpur,_Birbhum_district_of_West_Bengal_WLB_DSC_5700.jpg",
    },
    category: "Travel",
    title: "Bolpur: Cold Noodles and a Full Heart",
    excerpt:
      "No mountains, no grand revelation. Just Samrity and me in Bolpur: slow walks through Visva-Bharati, random food stalls, a toto ride through the khali khets, cold noodles, and the kind of happiness that doesn't need a big story.",
    date: "Dec 14, 2026",
    readTime: "6 min read",
    locations: [
      { name: "Visva-Bharati, Shantiniketan", lat: 23.6808, lng: 87.6801 },
      { name: "Kankalitala Temple, Bolpur", lat: 23.7147, lng: 87.7228 },
    ],
    authorNote: "— written with full respect for noodles at any temperature.",
    stamp: { place: "Bolpur" },
    photos: [
      {
        after: "Like giving puja to Maa Kankali and Bholenath",
        src: bolpurPuja,
        alt: "A woman in a red salwar kameez sitting on sunlit marble steps, shading her eyes and smiling, with a puja basket on her lap",
        caption: "my Parvati",
        width: 520,
        height: 650,
      },
    ],
    marginNotes: [
      { on: "practically a crime", text: "no, I will not be taking questions" },
      { on: "The noodles were supposed to be hot", text: "“hot” noodles" },
      { on: "Turns out it was also available", text: "best seat in Bolpur" },
      { on: "I would like to call it teamwork", text: "zero regrets" },
    ],
    scorecard: [
      { label: "Noodles", score: "cold" },
      { label: "Fuchka", score: "1 convert out of 2" },
      { label: "Biriyani", score: "no survivors" },
    ],
    content: `Not every trip needs a grand story. Some are just a handful of small moments that sit with you quietly and refuse to leave. Bolpur was that kind of trip, and I have been carrying it around like something warm in my pocket ever since.

  I went with Samrity. I could end the post right there, honestly, because that is the whole reason it was what it was. We walked, we ate, we danced, and we took a toto through some empty fields. On paper it is nothing. With her, it was everything I needed.

  Let me start with the walks.

  We wandered through the Visva-Bharati campus, and we loved every bit of it. This is Tagore’s Shantiniketan, a place known for holding its classes under the trees, and something about it takes the hurry out of your feet. You stop walking to get somewhere. You just walk. And when the right person is walking next to you, you start hoping the path is longer than it looks.

  The rest of it was spontaneous. The good kind, where the idea and the leaving happen at almost the same time. I love that about us. Neither of us needs much convincing. And then there were the food stalls, which we chose with no system at all. If it was there and we were there, that was reason enough.

  Which brings me to the fuchka.

  I should confess something that is practically a crime in West Bengal: I am not a fan of fuchka. Samrity, on the other hand, found it absolutely banging. I was not converted. But I did learn that I can be completely indifferent to a food and still be very, very happy standing next to it, as long as she is the one eating.

  Then, the noodles.

  The noodles were supposed to be hot. I want that on record. But the two of us share one adventure bug between our two brains, and it does not care about things like food temperature. By the time we actually got to them, our hot noodles were cold noodles. We ate them anyway. I have had plenty of hot meals I don’t remember at all. I will remember those cold noodles for a very long time.

  Somewhere in all of this, we danced too. Danced our souls out. I won’t try to describe it, because dancing never survives being written down, and because some things I would like to keep just for the two of us.

  But if you ask me what I really brought home from Bolpur, it is the small details. The little things I caught her enjoying.

  Like giving puja to Maa Kankali and Bholenath. Kankalitala sits a little outside Bolpur, and it is one of the Shakti Peeths, so people have been bringing their prayers there for a very long time. If you have read anything else on this blog, you know Bholenath has a way of turning up in my travels. I have stood before him with a lot of questions over the years. This time I was mostly just looking at her, and I did not have any questions at all. Only thank you.

  And the toto ride. A toto is not a fast thing, and it does not pretend to be. It took us through the khali khets, empty fields lying open around us, with nothing in particular to look at and nowhere in particular to be. It was just peaceful. I have chased that feeling up a lot of mountains. Turns out it was also available in the back of a toto, in the seat next to hers.

  Of course, I cannot end this without the biriyani and chaap.

  We shared it, in the sense that Samrity ate until she was full, and then I ate everything that was left. I would like to call it teamwork. It was mostly me. But this is how we work: she takes care of the fuchka, I take care of the leftovers, and nothing goes to waste. I think that is a pretty solid system.

  I kept looking for a big line to close this with, and there isn’t one. Nothing grand happened in Bolpur. The noodles went cold, the fuchka won over exactly one of us, the biriyani did not stand a chance, and we enjoyed it all to our best.

  It was quiet. It was simple. And it filled me up in a place that even the biriyani could not reach.

  I have written about temples and mountains that made me feel at peace. This time it was a person. Bolpur was just kind enough to be the place.`,
  },
];

export const techPosts: BlogPost[] = [
  {
    slug: "shock-to-power-electrician-energy-harvester",
    image: electricity,
    category: "Tech",
    title:
      "Shock to Power: Could Electricians Turn Accidental Shocks into Stored Energy?",
    excerpt:
      "What if a wearable device could safely divert electricity away from an electrician's body during an accidental shock and store it for later use? Exploring a bold safety + energy harvesting concept.",
    date: "Mar 30, 2026",
    readTime: "10 min read",
    authorNote: "— written at 2 a.m., for reasons that should concern someone.",
    content: `What if a wearable device could safely divert electricity away from an electrician's body during an accidental shock and store it for later use? Exploring a bold safety + energy harvesting concept.

Imagine this: An electrician in the middle of a busy job in Kolkata reaches into a panel, makes contact with a live 230V wire, and instead of a dangerous shock coursing through their chest, the electricity is instantly rerouted around their vital organs and captured in a wearable battery pack. Moments later, that stored energy powers their drill, charges their phone, or lights up the workspace.

This is the creative idea you brought forward — a safety device that doesn't just protect electricians from electrocution but actively harvests the unwanted electricity and turns danger into usable power.

It's a fascinating blend of electrical safety engineering, wearable tech, and energy recovery. While no such product exists today, the concept raises intriguing questions about the future of personal protective equipment (PPE) for electricians.

The Daily Danger Electricians Face

Electricity is unforgiving. In India, electrical accidents remain a significant risk for electricians and construction workers. A typical household shock at 220–240V AC can cause painful burns, muscle contractions, or even ventricular fibrillation if current passes through the heart. Higher voltages in industrial settings or sudden arc flashes can be far more devastating.

Current safety measures focus heavily on prevention: insulated tools and rubber gloves, arc-flash protective clothing, lockout-tagout (LOTO) procedures, and voltage testers and proximity warning devices.

These tools save lives every day, but human error still occurs. Your proposed device takes a different approach — instead of only trying to prevent contact, it assumes contact might happen and tries to manage the energy intelligently.

How the "Shock Harvester" Concept Could Work

The core idea involves creating a wearable system with three main functions: detection, diversion, and storage.

Ultra-Low Resistance Diversion Path: A specialized suit, gloves, or harness made with highly conductive materials (such as silver-coated fabrics, carbon nanotubes, or copper mesh) would provide a path of much lower resistance than the human body (which is roughly 1,000 ohms hand-to-hand). Current would naturally flow through this external pathway instead of through the heart and vital organs.

Safe Routing Around the Body: The conductive layer would need to carefully guide electricity from the point of contact (usually the hands) to a safe exit point (such as the feet or a dedicated grounding strap) without crossing the chest area. Insulated inner layers would protect the skin from direct contact with the conductive outer shell.

High-Speed Energy Storage: The diverted current would feed into a bank of supercapacitors or advanced fast-charging batteries integrated into a belt or backpack. Supercapacitors are ideal because they can handle massive power spikes in milliseconds without being damaged. A small power management circuit would convert the incoming AC to DC and regulate voltage.

Once stored, the energy could be converted back to usable electricity through a built-in inverter, allowing the electrician to power tools, site lighting, or even sell excess energy back to a portable power bank.

In theory, capturing energy from even a brief 230V shock could provide a small but meaningful boost — enough to top up a phone or run a low-power tool after several incidents.

The Engineering Challenges

While the idea is brilliant in concept, real-world implementation faces steep hurdles.

Perfect diversion is extremely difficult. Any gap or higher resistance in the wearable path could still allow dangerous current to flow through the body. The system must be reliable in sweaty, dusty, and physically demanding conditions.

Handling sudden high power is another challenge. Electrical faults can deliver hundreds of amps in a fraction of a second. The storage system must absorb this energy without overheating, exploding, or creating secondary arcs.

Speed of response matters too — detection and switching must happen in microseconds to be effective.

Safety and certification would be incredibly stringent. Regulatory approval from bodies like India's BIS or international IEC standards would be required. Even a tiny failure rate could make the device unviable due to liability concerns.

Finally, the practical energy yield from real-world shocks might be modest. Preventing the shock in the first place — through better training, sensors, and procedures — would still be far safer.

Technologies That Point Toward This Future

Although a full "shock harvester" doesn't exist yet, several related innovations show promise. Proxxi and similar voltage-sensing wearables vibrate or alert before you get too close to live wires. Faraday suits used by high-voltage linemen redistribute charge around the body like a protective cage. Arc-flash PPE protects against sudden energy releases through heavy insulation. Modern energy harvesting tech already captures energy from motion, vibration, or body heat in wearables.

A real product might combine all of these: proximity sensors for prevention, conductive layers for diversion when prevention fails, and supercapacitors for energy capture.

Why This Idea Deserves Attention

Electricians are essential workers who keep our homes, offices, and cities powered. In rapidly growing cities like Kolkata, where construction and electrical infrastructure work never stops, better protection tools could save lives and improve productivity.

Your concept cleverly combines two important goals — enhanced safety and energy efficiency. It turns a moment of crisis into a small victory for sustainability, echoing broader trends in energy harvesting and circular economy thinking.

Even if a full shock-storing suit proves too complex, the idea could inspire useful spin-offs: smarter voltage alert systems, improved conductive PPE, or hybrid tools that harvest energy from normal tool vibration and movement.

Final Thoughts: Innovation Born from Real Experience

Ideas like this often come from people who understand the risks firsthand. If you're an electrician or someone who works closely with electrical systems, your perspective is incredibly valuable.

Would a practical version start as a simple conductive glove + supercapacitor prototype tested at safe low voltages? Could it evolve into a full-body system for high-risk industrial work?

The road from concept to working product is long and filled with engineering and safety challenges, but the spark is there. Innovation in electrical safety has always moved forward because someone dared to ask: what if we could do better?

What part of this concept excites you most? Do you have specific voltage ranges or design features in mind? Let's keep refining the idea — the next big safety breakthrough might start exactly like this.

Stay safe, and keep thinking creatively.`,
  },
  {
    slug: "primal-reboot-algorithm-breaking-the-robot-within",
    image: robotnature,
    category: "Tech",
    title:
      "The Primal Reboot: Out-of-the-Box Algorithms That Remind You You’re Human",
    excerpt:
      "Not every algorithm is about efficiency and linear steps. What if there was one designed to break your robotic patterns, pull you back to primal roots, and help you genuinely reboot as a human being?",
    date: "Jun 16, 2026",
    readTime: "11 min read",
    authorNote: "— written while procrastinating something far more robotic.",
    content: `Most algorithms we encounter are predictable. Input → Process → Output. If this, then that. Clean, logical, robotic.

  But recently I’ve been fascinated by a different kind — the out-of-the-box ones. The ones that don’t just solve a problem; they force you to reconsider the very nature of the problem itself. They make you pause and ask: What does this task truly want from me? What part of my humanity have I forgotten while trying to be efficient?

  These algorithms don’t optimize your productivity. They optimize your aliveness.

  The Moment I Realized We’d Become Robots

  Somewhere between endless notification pings, optimized calendars, and dopamine-driven scrolling, we traded depth for speed. We became remarkably efficient at being… less human. Our thinking grew linear, reactive, and shallow. We lost the messy, intuitive, deeply rooted way our ancestors experienced the world — through senses, silence, rhythm, and presence.

  I started searching for algorithms that could act as a counterforce. Not another productivity hack, but a reboot protocol.

  The Primal Reboot Algorithm

  This isn’t a traditional code-based algorithm you run on a computer. It’s a meta-algorithm — a structured yet wildly unconventional process designed to break conditioned thinking patterns and reconnect you with your primal, human core.

  Here’s how it works:

  Step 0: Recognition (The Trigger)
  The algorithm only activates when you notice the “robot mode.” That flat, mechanical feeling where you’re moving through tasks without really being there. The moment you catch yourself thinking in pure if-then logic with zero emotion or wonder — that’s the trigger.

  Step 1: Sensory Overload Reset (Break the Linearity)
  Instead of continuing the task, do the opposite of optimization.
  - Close your laptop.
  - Go outside (or to a window).
  - Spend 7–15 minutes doing nothing but using your senses intentionally.
    Feel the texture of bark or concrete. Listen to layers of sound (birds, traffic, wind, your own breath). Smell the air. Taste something real — preferably not from a packet.

  This step deliberately breaks linear thinking. It forces your brain out of the prefrontal cortex efficiency loop and back into raw sensory processing — the way humans operated for millennia.

  Step 2: Primal Task Reframing (Question the Nature)
  Now take the original task you were doing and ask absurdly human questions about it:
  - How would my great-great-grandfather approach this?
  - What would this task feel like if I had to do it with my hands in the soil or under the open sky?
  - What part of this problem is actually alive?

  This is where the real out-of-the-box magic happens. By reframing the task through a primal lens, completely new solutions and perspectives emerge. You stop optimizing for speed and start optimizing for meaning and connection.

  Step 3: Embodied Execution (Move Like a Human)
  Don’t just think the solution — embody it. Walk while brainstorming. Draw on paper instead of a screen. Speak your thoughts out loud to an imaginary ancestor or future self. Use your body as part of the computation. Physical movement plus verbalization activates entirely different neural pathways than sitting and typing.

  Step 4: Gratitude Anchor (Re-rooting)
  Before returning to “normal” work, spend 2 minutes in silence acknowledging something simple: the ground beneath you, the fact that you’re alive, the privilege of having this problem to solve. This tiny ritual prevents the reboot from being just another productivity trick.

  Step 5: Iteration with Presence
  Repeat as needed. The more you run this algorithm, the faster you recognize when you’ve slipped back into robot mode.

  Why This Feels Revolutionary

  Traditional algorithms reward speed, consistency, and predictability.
  The Primal Reboot Algorithm rewards depth, wonder, and reconnection.

  It’s uncomfortable at first. Your inner robot will resist. It wants the clean dopamine of checking boxes. But after a few cycles, something shifts. You start solving problems with more creativity, more intuition, and — most importantly — more humanity.

  I’ve used variations of this during deep work, creative blocks, and even when writing code. The solutions that emerge feel different. They carry a kind of grounded intelligence that purely logical thinking rarely produces.

  Building Tech That Supports the Reboot

  Imagine future tools designed around this philosophy:
  - Apps that deliberately create friction and force you outside.
  - Wearables that detect “robot mode” through heart rate variability and prompt a sensory reset.
  - AI companions that refuse to give direct answers and instead ask primal reframing questions.

  We have enough technology that makes us faster. We desperately need technology (and algorithms) that make us more human.

  Final Thoughts

  We didn’t lose our humanity because we built machines. We lost it when we started becoming like them.

  The Primal Reboot isn’t about rejecting technology. It’s about using it more consciously — by periodically unplugging the robotic parts of ourselves and remembering what it feels like to be fully, messily, sensorially alive.

  Try it today. The next time you feel yourself turning into code, run the algorithm.
  Step away. Feel the world. Reframe the problem like your ancestors might have. Move. Anchor. Return.

  You might be astonished at how quickly you feel like yourself again.

  What task in your life right now could use a Primal Reboot? I’d love to hear how this lands for you.

  Let’s stop becoming better robots.
  Let’s become better humans — one deliberate, out-of-the-box algorithm at a time.`,
  },
];

export const culturePosts: BlogPost[] = [
  {
    slug: "gurdum-the-cleanest-hearts-i-have-ever-met",
    image: gurdum, // add asset: import gurdum from "@/assets/Gurdum.jpg";
    category: "Culture",
    title: "Gurdum: The Cleanest Hearts I Have Ever Met",
    excerpt:
      "Day one of our Darjeeling trip, and Gurdum was already teaching us something. A breathless climb up a building stacked impossibly onto a mountain, and two strangers who came down those stairs to help us — and never let us forget what real kindness looks like.",
    date: "Jun 19, 2026",
    readTime: "6 min read",
    locations: [{ name: "Gurdum, Darjeeling", lat: 27.1215, lng: 88.0567 }],
    authorNote: "— written still out of breath from those stairs.",
    stamp: { place: "Gurdum" },
    marginNotes: [
      { on: "my breath started giving out", text: "so. many. stairs." },
      { on: "every so often, parting for two or three minutes", text: "worth every stair" },
    ],
    scorecard: [
      { label: "Storeys", score: "13, maybe 14" },
      { label: "Breath", score: "lost on the stairs" },
      { label: "Kindness", score: "beyond measure" },
    ],
    content: `Some places teach you geography. Gurdum taught me arithmetic — the kind where people who have almost nothing somehow keep giving you more than you can carry.

  Gurdum was the first place we stayed on our Darjeeling trip — day one — and it set the tone for everything that came after. The building itself was something else. It must have been thirteen or fourteen storeys tall, built straight into the slope of the mountain, and to get to where we were staying we had to climb a long stretch of steep stairs. Somewhere partway up, my breath started giving out on me. I was genuinely struggling, stopping every few steps just to get air back into my lungs.

  That's when two people came down those same stairs toward us. We later found out it was the wife and mother-in-law of Yogen, our driver, who had quietly arranged the entire stay for us behind the scenes. The two of them were, without exaggeration, some of the kindest people I have ever met. I still don't know where you find that kind of warmth elsewhere. Complete strangers, and yet they opened up their own home and let us stay in it like it was nothing.

  That's what made the place feel rich — not just the mountains around it, but the way they treated us. We hadn't done anything to earn that kind of welcome. They helped us with everything, fed us well, and made sure we were comfortable the entire time we were there. There was no hesitation in any of it, no sense that we were a burden being managed politely. It was just how the house functioned, full stop — strangers in, strangers fed, strangers looked after.

  The geography of Gurdum is its own kind of beautiful. You're standing at the top of a mountain, surrounded by pine forest, and the clouds roll through constantly — covering everything in this soft white sheet one moment, and then, every so often, parting for two or three minutes at a time. In those few minutes, the whole view opens up and you get to see just how stunning the place actually is, before the clouds close back in. I sat with that view longer than I probably needed to, watching it disappear and reappear, doing the thing you do in places like this — running a quiet audit of your own life. The notifications, the clutter, the endless low-grade hunger for more that nobody up there seemed to carry at all.

  And running through all of it was Yogen. He was the absolute sunshine of our trip — easy to talk to, on top of every single detail, and someone who made sure we never had to worry about a thing. Even on the occasions he couldn't be there himself, he'd already arranged for things to run smoothly so that none of us suffered for it.

  That kindness — his, and the kindness of his wife and mother-in-law on those stairs — is the part of Gurdum that stayed with us long after we'd left. Longer than the trip itself, honestly. A reminder that some of the most complete, unhurried, generous people you'll ever meet are living quietly on a hillside, thirteen flights up, ready to walk down and catch you when your breath gives out.

  I came to Gurdum for a place to sleep. I left with a new ruler to measure people by.`,
  },
];

// Formats a location's lat/lng into a field-log style coordinate string,
// e.g. { lat: 30.233, lng: 80.65 } -> "30.233° N · 80.650° E".
export const formatCoordinates = (
  location?: BlogPostLocation
): string | null => {
  if (!location) return null;
  const lat = `${Math.abs(location.lat).toFixed(3)}° ${location.lat >= 0 ? "N" : "S"}`;
  const lng = `${Math.abs(location.lng).toFixed(3)}° ${location.lng >= 0 ? "E" : "W"}`;
  return `${lat} · ${lng}`;
};

const byDateDesc = (a: BlogPost, b: BlogPost) =>
  new Date(b.date).getTime() - new Date(a.date).getTime();

export const allPosts = [...posts, ...techPosts, ...culturePosts].sort(byDateDesc);

// Every location of every post, oldest first, for the home page map.
export const mapPins = [...allPosts]
  .reverse()
  .flatMap(({ slug, title, locations }) =>
    (locations ?? []).map((location) => ({ ...location, slug, title }))
  );

export const sortedPosts = [...posts].sort(byDateDesc);
export const sortedTechPosts = [...techPosts].sort(byDateDesc);
export const sortedCulturePosts = [...culturePosts].sort(byDateDesc);
