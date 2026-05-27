export type PlanDay = {
  day_number: number;
  title: string;
  ref: string;
  reflection: string;
  prompt: string;
};

export type Plan = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  cover_icon: "Feather" | "Music2" | "Sprout" | "Anchor" | "Cross" | "Mountain" | "Sun" | "Star" | "Compass" | "Crown";
  display_order: number;
  days: PlanDay[];
};

function anxietyDays(): PlanDay[] {
  return [
    { day_number: 1, title: "Cast the Whole Weight", ref: "1 Peter 5:6-7", reflection: "Peter writes to a church under pressure and tells them to cast their anxiety on God — not because anxiety is small, but because God's care is large. Casting is not denial. It is transfer. You hand the weight over because someone stronger can hold it.", prompt: "Write down the one anxiety you keep picking up again. Then write underneath it: 'God, I cast this on you because you care for me.'" },
    { day_number: 2, title: "Do Not Be Anxious", ref: "Philippians 4:6-7", reflection: "Paul writes from a prison cell, and yet he says, 'Do not be anxious about anything.' How? By replacing worry with three things — prayer, supplication, and thanksgiving. The peace that comes is not the absence of trouble. It is the presence of God guarding your heart.", prompt: "List three specific things you can thank God for in the middle of what you're worried about." },
    { day_number: 3, title: "He Is With You", ref: "Isaiah 41:10", reflection: "Fear is loud, but God is closer. Five times in one verse he repeats his presence: I am with you, I am your God, I will strengthen, I will help, I will uphold. Anxiety shrinks when you remember who is in the room.", prompt: "Where did you sense God's nearness today, even faintly?" },
    { day_number: 4, title: "Come to Me", ref: "Matthew 11:28-30", reflection: "Jesus does not say 'pull yourself together.' He says 'come to me.' He offers a yoke that fits, a rest that is real. Anxiety thrives on hurry. Jesus invites you to slow your pace to his.", prompt: "What hurry are you carrying that Jesus did not ask you to carry?" },
    { day_number: 5, title: "The Lord Is My Shepherd", ref: "Psalm 23", reflection: "David, who knew real danger, sings of green pastures and still waters. The shepherd does not promise no valleys — he promises company through them. Anxiety dies in the presence of a good shepherd.", prompt: "Read Psalm 23 slowly. Underline the verb that strikes you most. Why that one?" },
    { day_number: 6, title: "Be Still", ref: "Psalm 46:10", reflection: "'Be still and know that I am God.' Stillness is not laziness. It is a discipline. It is refusing to do God's work of holding the world together — because he already is.", prompt: "Set a timer for 3 minutes. Sit. Breathe. Say only: 'You are God. I am not.'" },
    { day_number: 7, title: "Perfect Love", ref: "1 John 4:18", reflection: "Perfect love casts out fear. Not perfect circumstances. Not perfect control. Love. The kind of love that went all the way to a cross is the only thing strong enough to drive fear out of you for good.", prompt: "Write a short letter to your anxious self from the perspective of a God who loves you perfectly." },
  ];
}

function psalmsDays(): PlanDay[] {
  const refs: [string, string, string, string][] = [
    ["Anchor", "Psalm 1", "The blessed life begins with what you root yourself in.", "What are you rooting your hope in this week?"],
    ["King", "Psalm 2", "The nations rage, but God is unshaken.", "What 'rage' around you needs to be handed back to God?"],
    ["Shepherd", "Psalm 23", "Through the valley, you are not alone.", "Which line of Psalm 23 do you most need today?"],
    ["Light", "Psalm 27", "The Lord is my light and salvation — whom shall I fear?", "Name one fear and put it next to 'the Lord is my light.'"],
    ["Refuge", "Psalm 46", "Be still and know that I am God.", "Where is stillness most missing from your day?"],
    ["Mercy", "Psalm 51", "Create in me a clean heart, O God.", "What is one thing you want washed clean today?"],
    ["Wait", "Psalm 62", "For God alone my soul waits in silence.", "What are you waiting on that feels heavy?"],
    ["Dwelling", "Psalm 84", "Better is one day in your courts than a thousand elsewhere.", "Where do you most sense God's nearness?"],
    ["Eternal", "Psalm 90", "Teach us to number our days.", "If you knew this week was a gift, how would you spend it?"],
    ["Praise", "Psalm 103", "Bless the Lord, O my soul.", "List five blessings you've forgotten lately."],
    ["Word", "Psalm 119:105", "Your word is a lamp to my feet.", "Where is God's word lighting your next step?"],
    ["Known", "Psalm 139", "You have searched me and known me.", "What part of you have you been hiding from God?"],
    ["Trust", "Psalm 121", "I lift my eyes — my help comes from the Lord.", "What 'hills' are you looking to instead of God?"],
    ["Praise All", "Psalm 150", "Let everything that has breath praise the Lord.", "Praise God simply for being God."],
  ];
  return refs.map(([title, ref, reflection, prompt], i) => ({ day_number: i + 1, title, ref, reflection, prompt }));
}

function genesisWeekDays(): PlanDay[] {
  return [
    { day_number: 1, title: "In the Beginning", ref: "Genesis 1:1-5", reflection: "Before the universe, before the chaos, God is. Creation is not a war between equals. It is a song sung by a sovereign. Light is the first thing he speaks — and it is good.", prompt: "Where do you need God to speak light into your chaos right now?" },
    { day_number: 2, title: "Made in His Image", ref: "Genesis 1:26-31", reflection: "You were not an afterthought. You were the climax. God made humans to bear his image — his creativity, his rule, his love.", prompt: "What does it mean for you to bear God's image today, in your ordinary work?" },
    { day_number: 3, title: "The Sabbath", ref: "Genesis 2:1-3", reflection: "God rested. Not because he was tired — but because rest is holy. Sabbath is woven into the fabric of creation before sin enters the world.", prompt: "What would a real day of rest look like for you this week?" },
    { day_number: 4, title: "The Garden", ref: "Genesis 2:7-25", reflection: "God forms man from dust and breathes life into him. The garden is intimacy — walking with God in the cool of the day.", prompt: "When was the last time you felt that kind of nearness?" },
    { day_number: 5, title: "The Fall", ref: "Genesis 3:1-13", reflection: "Sin does not enter through a monster. It enters through a question — 'Did God really say?' Doubt his goodness, and shame follows.", prompt: "What lie about God are you tempted to believe lately?" },
    { day_number: 6, title: "The First Promise", ref: "Genesis 3:14-21", reflection: "Even in the curse, a promise. A seed will crush the serpent's head. The gospel is whispered in Genesis 3.", prompt: "Where do you see God making promises in the middle of your mess?" },
    { day_number: 7, title: "A New Beginning", ref: "Genesis 8:20-22; 9:8-17", reflection: "The flood is judgment. But the rainbow is covenant. God commits to keep the world running until the seed comes.", prompt: "What 'rainbow' — sign of God's faithfulness — can you point to in your life?" },
  ];
}

function hope30Days(): PlanDay[] {
  const seeds: [string, string][] = [
    ["Hope That Does Not Disappoint", "Romans 5:1-5"],
    ["A Living Hope", "1 Peter 1:3-9"],
    ["Future and Hope", "Jeremiah 29:11"],
    ["Renewed Strength", "Isaiah 40:28-31"],
    ["He Will Hold You Fast", "Isaiah 41:13"],
    ["Sufficient Grace", "2 Corinthians 12:9-10"],
    ["The God of All Comfort", "2 Corinthians 1:3-7"],
    ["Beauty for Ashes", "Isaiah 61:1-3"],
    ["Restored Years", "Joel 2:25-27"],
    ["I Will Restore", "1 Peter 5:10"],
    ["Joy in the Morning", "Psalm 30:5"],
    ["A Bruised Reed", "Matthew 12:18-21"],
    ["The God Who Sees", "Genesis 16:13"],
    ["I Am with You Always", "Matthew 28:18-20"],
    ["Living Water", "John 4:13-14"],
    ["A New Heart", "Ezekiel 36:26-27"],
    ["Made New", "2 Corinthians 5:17"],
    ["Anchored", "Hebrews 6:17-20"],
    ["He Restores My Soul", "Psalm 23:3"],
    ["No Condemnation", "Romans 8:1-4"],
    ["Nothing Can Separate", "Romans 8:31-39"],
    ["Hope of Glory", "Colossians 1:24-29"],
    ["His Yoke is Easy", "Matthew 11:28-30"],
    ["Treasures in Jars of Clay", "2 Corinthians 4:7-12"],
    ["A Time for Everything", "Ecclesiastes 3:1-11"],
    ["He Heals the Brokenhearted", "Psalm 147:1-6"],
    ["The Joy of the Lord", "Nehemiah 8:10"],
    ["Streams in the Desert", "Isaiah 43:18-21"],
    ["Faithful is He Who Calls", "1 Thessalonians 5:23-24"],
    ["The Hope Set Before Us", "Hebrews 12:1-3"],
  ];
  return seeds.map(([title, ref], i) => ({
    day_number: i + 1,
    title,
    ref,
    reflection: `Sit with this passage today. Read it twice slowly. Notice what God is promising and what he is asking of you. Hope is not optimism — hope is the settled certainty that God keeps his word.`,
    prompt: `Where do you most need hope today? Write the verse in your own words as a prayer.`,
  }));
}

function gospelsDays(): PlanDay[] {
  const seeds: [string, string][] = [
    ["The Word Became Flesh", "John 1:1-18"],
    ["The Beatitudes", "Matthew 5:1-12"],
    ["You Are Salt and Light", "Matthew 5:13-16"],
    ["The Lord's Prayer", "Matthew 6:5-15"],
    ["Do Not Worry", "Matthew 6:25-34"],
    ["Two Foundations", "Matthew 7:24-29"],
    ["Calming the Storm", "Mark 4:35-41"],
    ["The Good Shepherd", "John 10:1-18"],
    ["I Am the Resurrection", "John 11:17-44"],
    ["The Greatest Commandment", "Matthew 22:34-40"],
    ["The Prodigal Son", "Luke 15:11-32"],
    ["The Good Samaritan", "Luke 10:25-37"],
    ["Bread of Life", "John 6:35-51"],
    ["Light of the World", "John 8:12"],
    ["I Am the Way", "John 14:1-14"],
    ["The Vine and the Branches", "John 15:1-17"],
    ["The Comforter", "John 14:25-27"],
    ["Gethsemane", "Luke 22:39-46"],
    ["The Cross", "Luke 23:32-49"],
    ["The Empty Tomb", "John 20:1-18"],
    ["Peace Be With You", "John 20:19-23"],
  ];
  return seeds.map(([title, ref], i) => ({
    day_number: i + 1,
    title,
    ref,
    reflection: `Walk slowly with Jesus through this passage. Picture the scene. Hear his voice. The gospels are not just history — they are an invitation into a Person.`,
    prompt: `What is Jesus revealing about himself here? What is he asking of you?`,
  }));
}

function lentDays(): PlanDay[] {
  const seeds: [string, string][] = [
    ["Dust to Dust", "Genesis 3:19"],
    ["A Broken Heart", "Psalm 51:17"],
    ["Wilderness", "Matthew 4:1-11"],
    ["Take Up Your Cross", "Luke 9:23-25"],
    ["Treasures in Heaven", "Matthew 6:19-21"],
    ["The Narrow Way", "Matthew 7:13-14"],
    ["Forgiveness", "Matthew 6:14-15"],
    ["Pray in Secret", "Matthew 6:5-8"],
    ["Fast in Secret", "Matthew 6:16-18"],
    ["The Cost", "Luke 14:25-33"],
    ["The Rich Young Ruler", "Mark 10:17-31"],
    ["A Sinner Forgiven", "Luke 7:36-50"],
    ["Living Water", "John 4:7-15"],
    ["Born Again", "John 3:1-15"],
    ["The Lifted Up Son", "John 3:14-21"],
    ["Bread of Life", "John 6:48-58"],
    ["Lazarus Come Out", "John 11:38-44"],
    ["Mary's Anointing", "John 12:1-8"],
    ["Triumphal Entry", "Matthew 21:1-11"],
    ["The Temple Cleansed", "Matthew 21:12-17"],
    ["The Greatest Command", "Mark 12:28-34"],
    ["The Widow's Mite", "Luke 21:1-4"],
    ["Watch and Pray", "Matthew 24:36-44"],
    ["The Last Supper", "Luke 22:14-23"],
    ["A New Commandment", "John 13:31-35"],
    ["Footwashing", "John 13:1-17"],
    ["The True Vine", "John 15:1-11"],
    ["The Spirit of Truth", "John 16:5-15"],
    ["The High Priestly Prayer", "John 17"],
    ["Gethsemane", "Matthew 26:36-46"],
    ["Betrayed", "Matthew 26:47-56"],
    ["Peter's Denial", "Luke 22:54-62"],
    ["Before Pilate", "John 18:28-40"],
    ["Behold the Man", "John 19:1-16"],
    ["The Crucifixion", "John 19:17-30"],
    ["It Is Finished", "John 19:28-30"],
    ["The Tomb", "Matthew 27:57-66"],
    ["Holy Saturday", "Luke 23:55-56"],
    ["He Is Risen", "Luke 24:1-12"],
    ["On the Road to Emmaus", "Luke 24:13-35"],
  ];
  return seeds.map(([title, ref], i) => ({
    day_number: i + 1,
    title,
    ref,
    reflection: `Lent is a slow walk to the cross. Sit with this passage. Let it deepen your hunger for Christ. The wilderness leads somewhere — to a borrowed tomb that could not hold him.`,
    prompt: `What does Jesus ask of you today as you walk with him toward the cross?`,
  }));
}

export const READING_PLANS: Plan[] = [
  {
    slug: "7-days-through-anxiety",
    title: "7 Days Through Anxiety",
    subtitle: "Trade worry for the peace that guards your heart.",
    description: "A week of scripture, reflection, and journaling to walk anxiety to the cross and exchange it for the peace Paul promises in Philippians 4.",
    cover_icon: "Feather",
    display_order: 1,
    days: anxietyDays(),
  },
  {
    slug: "14-days-of-psalms",
    title: "14 Days of Psalms",
    subtitle: "The honest prayers of God's people.",
    description: "Fourteen psalms across the spectrum — lament, praise, repentance, trust — to teach you to pray honestly and fully.",
    cover_icon: "Music2",
    display_order: 2,
    days: psalmsDays(),
  },
  {
    slug: "beginnings-genesis",
    title: "Beginnings: Genesis Week",
    subtitle: "The foundations of the whole story.",
    description: "Seven days through the opening chapters of Genesis — creation, image, sabbath, fall, promise.",
    cover_icon: "Sprout",
    display_order: 3,
    days: genesisWeekDays(),
  },
  {
    slug: "30-days-of-hope",
    title: "30 Days of Hope",
    subtitle: "A month-long anchor for the soul.",
    description: "Thirty passages that build hope — not optimism, but the settled certainty that God keeps his word.",
    cover_icon: "Anchor",
    display_order: 4,
    days: hope30Days(),
  },
  {
    slug: "21-days-through-the-gospels",
    title: "21 Days Through the Gospels",
    subtitle: "Walk slowly with Jesus.",
    description: "Three weeks of moments with Jesus — his teachings, his miracles, his cross, his rising.",
    cover_icon: "Cross",
    display_order: 5,
    days: gospelsDays(),
  },
  {
    slug: "lent-40-days-to-the-cross",
    title: "Lent: 40 Days to the Cross",
    subtitle: "A slow Lenten walk.",
    description: "Forty days of scripture to lead you from wilderness to crucifixion to empty tomb.",
    cover_icon: "Mountain",
    display_order: 6,
    days: lentDays(),
  },
  {
    slug: "7-days-of-gratitude",
    title: "7 Days of Gratitude",
    subtitle: "Wake up the heart that forgets.",
    description: "A week of scripture to retrain the soul toward thanksgiving — even when circumstances haven't changed yet.",
    cover_icon: "Sun",
    display_order: 7,
    days: gratitudeDays(),
  },
  {
    slug: "sermon-on-the-mount",
    title: "Sermon on the Mount",
    subtitle: "The way of the kingdom, in Jesus' own words.",
    description: "Ten days through Matthew 5–7 — the manifesto of the upside-down kingdom.",
    cover_icon: "Star",
    display_order: 8,
    days: sermonMountDays(),
  },
  {
    slug: "finding-gods-will",
    title: "Finding God's Will",
    subtitle: "Direction for the unsure.",
    description: "Seven passages on guidance, wisdom, and trusting God when the next step isn't obvious.",
    cover_icon: "Compass",
    display_order: 9,
    days: guidanceDays(),
  },
  {
    slug: "proverbs-for-a-week",
    title: "Proverbs for a Week",
    subtitle: "Practical wisdom for daily life.",
    description: "Seven daily readings drawn from Proverbs on speech, work, friendship, and the fear of the Lord.",
    cover_icon: "Crown",
    display_order: 10,
    days: proverbsDays(),
  },
];

function gratitudeDays(): PlanDay[] {
  const seeds: [string, string, string, string][] = [
    ["Give Thanks in All Circumstances", "1 Thessalonians 5:16-18", "Paul says 'in all circumstances' — not 'for' all. Gratitude is not denial of pain; it is defiance of despair. It insists that God is still good even when life is not.", "Name one painful circumstance, then one thing you can thank God for inside of it."],
    ["His Steadfast Love", "Psalm 136:1", "The refrain of Psalm 136 — 'his steadfast love endures forever' — repeats 26 times. Gratitude is a discipline of remembering what does not change.", "Write your own refrain for today: 'His love endures forever, even when ___.'"],
    ["Count the Blessings", "James 1:17", "Every good gift is from above. Gratitude is the practice of tracing things back to the Giver. Without it, gifts become entitlements.", "List five gifts from today — small and large — and thank the Giver for each."],
    ["A Sacrifice of Praise", "Hebrews 13:15", "Praise is called a sacrifice because some days it costs something to offer. The lips that thank God in dry seasons are doing real work.", "What is hard to thank God for today? Thank him for it anyway."],
    ["Enter His Gates", "Psalm 100", "You don't enter God's presence with complaint. You enter with thanksgiving. Gratitude is the doorway, not the destination.", "Pray Psalm 100 aloud slowly. Let it set the tone for your whole day."],
    ["Forget Not His Benefits", "Psalm 103:1-5", "David tells his own soul to remember. Gratitude requires preaching to yourself when you'd rather grumble.", "What benefit of God's have you been forgetting? Write it down where you'll see it."],
    ["The Tenth Leper", "Luke 17:11-19", "Ten were healed. One came back. Gratitude separates the casual receiver from the worshipper.", "Where in your life have you received without returning to thank the Giver?"],
  ];
  return seeds.map(([title, ref, reflection, prompt], i) => ({ day_number: i + 1, title, ref, reflection, prompt }));
}

function sermonMountDays(): PlanDay[] {
  const seeds: [string, string][] = [
    ["The Beatitudes", "Matthew 5:1-12"],
    ["Salt and Light", "Matthew 5:13-16"],
    ["The Higher Law", "Matthew 5:17-30"],
    ["Love Your Enemies", "Matthew 5:38-48"],
    ["Pray in Secret", "Matthew 6:5-15"],
    ["Treasures in Heaven", "Matthew 6:19-24"],
    ["Do Not Worry", "Matthew 6:25-34"],
    ["Judge Not", "Matthew 7:1-6"],
    ["Ask, Seek, Knock", "Matthew 7:7-12"],
    ["Two Foundations", "Matthew 7:24-29"],
  ];
  return seeds.map(([title, ref], i) => ({
    day_number: i + 1,
    title,
    ref,
    reflection: `The Sermon on the Mount is the constitution of the kingdom — and the most subversive text in human history. Read it slowly. Let it unsettle you before it forms you.`,
    prompt: `What does Jesus ask of you here that you have been avoiding?`,
  }));
}

function guidanceDays(): PlanDay[] {
  const seeds: [string, string, string, string][] = [
    ["Trust in the Lord", "Proverbs 3:5-6", "The path becomes clear not when you understand it, but when you stop leaning on your own understanding. Trust precedes clarity.", "Where are you trying to think your way through something God is asking you to trust him through?"],
    ["A Lamp to My Feet", "Psalm 119:105", "God's word lights enough of the path for the next step — rarely the whole road. Walk what is lit.", "What is the next faithful step, even if you can't see the one after it?"],
    ["Ask for Wisdom", "James 1:5", "James says if anyone lacks wisdom, ask. God gives generously and without reproach. He is not annoyed by your needing him.", "What decision needs God's wisdom today? Ask, simply."],
    ["He Directs Steps", "Proverbs 16:9", "You can plan; God directs. The tension between your planning and his directing is not failure — it's relationship.", "What plan do you need to hold loosely today?"],
    ["Be Still", "Exodus 14:13-14", "The Israelites at the Red Sea were told to be still. Sometimes the next step is to stop moving and let God act.", "What might 'stillness' look like in the situation you're trying to force?"],
    ["Delight Yourself", "Psalm 37:4-5", "Delight in the Lord first; the desires follow. Guidance flows from communion, not from anxious searching.", "How would you spend today if delighting in God were the only goal?"],
    ["The Voice Behind You", "Isaiah 30:21", "'This is the way, walk in it.' God's guidance often comes as a quiet voice behind you, not a loud one ahead.", "Where do you sense a quiet nudge that you've been ignoring?"],
  ];
  return seeds.map(([title, ref, reflection, prompt], i) => ({ day_number: i + 1, title, ref, reflection, prompt }));
}

function proverbsDays(): PlanDay[] {
  const seeds: [string, string, string, string][] = [
    ["The Fear of the Lord", "Proverbs 1:1-7", "Wisdom begins not with information but with reverence. The fear of the Lord is the soil all other wisdom grows in.", "What would change in your day if you began it with reverence rather than rush?"],
    ["Guard Your Heart", "Proverbs 4:23", "Every flow of your life starts in your heart. Guard it — what you let in, what you dwell on, what you tolerate.", "What are you letting into your heart that you'd be better off without?"],
    ["Words That Heal", "Proverbs 15:1-4", "A gentle answer turns wrath away. Words have the power of life and death. Use them like a healer.", "Whose conversation today needs a soft answer from you?"],
    ["Diligent Hands", "Proverbs 10:4-5; 13:4", "Wisdom honors work. Diligence is not anxious hustle; it is faithful presence to what God has put in front of you.", "What work has God put in front of you that you've been avoiding?"],
    ["A Friend Loves", "Proverbs 17:17; 27:6", "True friendship is loyal, honest, and willing to wound when it helps. Casual friends say what you want; faithful friends say what is true.", "Who is the friend you need to thank — or the friend you need to be?"],
    ["Humility Before Honor", "Proverbs 11:2; 16:18; 22:4", "Pride is the door to ruin. Humility is the path to the only honor that lasts.", "Where has pride been quietly directing your decisions?"],
    ["Trust the Lord", "Proverbs 3:5-12", "All of Proverbs returns here: trust the Lord with everything, lean not on your own understanding. Wisdom is, finally, dependence.", "What part of your life have you not yet handed over to God's wisdom?"],
  ];
  return seeds.map(([title, ref, reflection, prompt], i) => ({ day_number: i + 1, title, ref, reflection, prompt }));
}
