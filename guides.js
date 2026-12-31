// The gift guide pages. build.mjs turns each one into guides/<slug>/ .
// picks: [gift id from gifts.js, why it suits this mom]. asks: [question, answer].
export const GUIDES = [
 {slug: "funny-gifts-for-mom", title: "Funny gifts for mom under $50",
  desc: "Funny gifts a mom will actually keep, from a screaming goat to chicken leg socks, all $50 or less.",
  intro: "A funny gift works when the joke is about something you share, not about her. Skip anything that jokes about her age, her weight or her cleaning. Go for objects that are simply, wonderfully odd.",
  picks: [
   ["goat", "Small enough for a desk, loud enough for a family meeting. The safest joke on this page."],
   ["socks", "The photo lasts longer than the socks. Give them to her in front of people."],
   ["duck", "A joke that keeps going for months, because she keeps finding them."],
   ["phone", "It makes calls and it is a banana. There is no second layer and it does not need one."],
   ["pet", "For the mom whose refrigerator is already a gallery."],
   ["gnome", "Choose one that is cheeky, not rude, if her neighbors are the talking kind."],
   ["wine", "Pick this only if she is relaxed about drinking jokes. If not, the ladle is a better bet."],
   ["nessie", "Funny and useful, which is how a joke gift survives the next clear-out."],
   ["karaoke", "The funniest thing here is what she will do with it after dinner."]
  ],
  asks: [
   ["What if she does not laugh?", "Pair the silly gift with a sincere card. If the joke misses, the card still lands."],
   ["Is a gag gift enough for a big birthday?", "On its own, usually not. Use it as the opener, then hand over something she can keep."]
  ]},
 {slug: "gifts-for-new-moms", title: "Gifts for new moms under $50",
  desc: "Useful, restful gifts for a new mom, chosen for one free hand and very little sleep. All $50 or less.",
  intro: "Everyone brings something for the baby. Bring something for her. The best gifts here work with one hand, need no setup and forgive her for leaving them half used on the arm of the couch.",
  picks: [
   ["warmer", "Her coffee will go cold several times a day. This fixes one of those."],
   ["blanket", "For the couch, which is now also the office, the dining room and the bed."],
   ["eyemask", "Sleep will come at noon. This makes noon look like night."],
   ["necklight", "Lets her read or find the pacifier without turning on the big light."],
   ["beltbag", "Carries phone, keys and one emergency snack while her arms are full."],
   ["slippers", "Choose a pair with a grippy sole if she will be walking around holding a baby."],
   ["five", "One line is about all she can manage, and it is all this book asks for."],
   ["massager", "Feeding and carrying are hard on the shoulders. Heat helps it feel like a break."],
   ["steam", "Look for a lightly scented set. Strong smells can be a lot around a newborn."]
  ],
  asks: [
   ["What should I avoid?", "Anything that needs assembling, watering or dusting, and any clothing in a guessed size."],
   ["What goes well with it?", "Dinner in a dish she does not have to return, and a visit that lasts under an hour."]
  ]},
 {slug: "gifts-for-grandma", title: "Gifts for Grandma under $50",
  desc: "Thoughtful gifts for Grandma that bring stories, visits and birds to the window. All $50 or less.",
  intro: "Most grandmothers do not need another ornament with the word Grandma on it. They want time, news and a reason for you to come over. These gifts give you something to do once you get there.",
  picks: [
   ["journal", "Ask her to fill in one page a week. You will want this book more than anything else she owns."],
   ["cards", "Good for the visit where everyone has already covered the weather."],
   ["feeder", "Company every morning, right at the window, with no leash."],
   ["recipe", "Her recipes, in her handwriting, in one place at last."],
   ["puzzle", "Pick one with larger pieces if the usual size has become annoying."],
   ["jar", "Useful every day, and it does not look like a comment on her age."],
   ["herb", "Something green to look after, at counter height."],
   ["blanket", "Choose one that goes in the washing machine. She will ask."],
   ["slippers", "Look for a closed back and a non-slip sole."]
  ],
  asks: [
   ["What if she says she has no room?", "Go for the feeder, which lives on the outside of the glass, or a gift that gets used up."],
   ["How do I make it personal?", "Fill in the first page, the first card or the first recipe yourself before you wrap it."]
  ]},
 {slug: "gifts-for-mother-in-law", title: "Gifts for your mother-in-law under $50",
  desc: "Tasteful gifts for a mother-in-law, from a butter crock to a herb garden. Hard to get wrong, all $50 or less.",
  intro: "The goal is to look thoughtful without looking like you tried to guess her deepest self. Stay with well-made versions of everyday things, and save the screaming goat for a later year.",
  picks: [
   ["butter", "Handsome on the counter, and an easy thing to compliment you on."],
   ["herb", "Better than flowers, because it is still there in a month."],
   ["tea", "Hard to get wrong, easy to share, and gone before it becomes clutter."],
   ["dish", "Small and pretty. Good when you have not known each other long."],
   ["garlic", "For a mother-in-law who cooks. It suggests you noticed."],
   ["spoonrest", "Choose a plain color that suits any kitchen, not a slogan."],
   ["board", "The move that gets you promoted. Your partner can supply the family recipe."],
   ["blanket", "A neutral color in a very soft fabric offends nobody."],
   ["cards", "A gentle way to hear the stories about your partner that you were promised."]
  ],
  asks: [
   ["How much should I spend?", "Match what your partner’s family usually spends. Going far above it can feel as awkward as going below."],
   ["Should it be from both of us?", "Yes, if you are giving one gift. Sign both names and let your partner write the first line."]
  ]},
 {slug: "gifts-for-stepmom", title: "Gifts for a stepmom or bonus mom under $50",
  desc: "Warm, low-pressure gifts for a stepmom or bonus mom, with card lines that say enough and not too much.",
  intro: "There is no script for this one, which is why the greeting card aisle is so unhelpful. You do not have to define the relationship. Pick something that shows you know what she likes, and be specific in the card.",
  picks: [
   ["prop", "A gift about growing something slowly. You can leave it unsaid."],
   ["dish", "Simple and personal without being a statement."],
   ["nessie", "Good if the two of you get along through jokes."],
   ["karaoke", "For the bonus mom who made the house louder in the best way."],
   ["map", "Mark one place you have been together, even if it was a gas station."],
   ["cards", "Useful when you are still learning each other’s stories."],
   ["sourdough", "A project you can both check on."],
   ["hori", "For the gardener. It is a surprisingly cool thing to be given."],
   ["letters", "For later, when you have more to say than fits on a card. Check that the prompts suit you both."]
  ],
  asks: [
   ["What do I write if I do not call her Mom?", "Use her name and thank her for one real thing she did. That beats any title."],
   ["Is Mother’s Day appropriate?", "If you want to mark it, yes. A small gift and a short note is plenty."]
  ]},
 {slug: "gifts-for-mom-who-has-everything", title: "Gifts for the mom who has everything, under $50",
  desc: "For the mom who has everything: gifts that get eaten, grown, written or used up. All $50 or less.",
  intro: "She has the scarf. She has the candle. She has three of the thing you were about to buy. So give her something that did not exist before you gave it, or that will not exist once she is done with it.",
  picks: [
   ["board", "Nobody else owns one with her mother’s handwriting on it."],
   ["letters", "The one book she cannot possibly have already."],
   ["oyster", "She does not have mushrooms growing on the counter. Yet."],
   ["sourdough", "It turns into bread, which is never the wrong size."],
   ["nook", "A few evenings of absorbing work, and then a tiny street on her shelf."],
   ["map", "It is about her own trips, so nobody can have bought her the finished version."],
   ["tea", "Gets used up and takes no shelf space for long."],
   ["journal", "She has everything except the stories written down."],
   ["hori", "The odds that someone already gave her a Japanese digging knife are low."]
  ],
  asks: [
   ["What if she really does buy everything herself?", "Then she buys things, not time. Attach a date to the gift and show up for it."],
   ["Are gift cards a bad idea?", "Not at all, but pair one with something small to unwrap."]
  ]},
 {slug: "gifts-for-mom-who-wants-nothing", title: "What to get a mom who says she wants nothing",
  desc: "She said “don’t get me anything.” Here is what that usually means and what to give her, all under $50.",
  intro: "Nothing rarely means nothing. It means do not waste money, do not make a fuss and please do not make her store it. A small, personal gift passes all three tests.",
  picks: [
   ["letters", "Costs little, takes effort, and effort is the part she will notice."],
   ["recipe", "You are not giving her a thing. You are asking for hers."],
   ["five", "She can fill it in without leaving the kitchen table."],
   ["steam", "Gone in a week, enjoyed every time."],
   ["seeds", "A gift that is mostly dirt and patience. She will respect that."],
   ["dish", "So small that it hardly counts, which is the idea."],
   ["cards", "The gift is really the dinner where you use them."],
   ["tea", "She will offer you a cup, and now you are having a visit."]
  ],
  asks: [
   ["What if she means it?", "Then bring food, stay for an hour and do one job around the house without being asked."],
   ["Should I just skip it?", "If she has asked more than once and clearly, respect it. A card with a real message is always allowed."]
  ]},
 {slug: "long-distance-gifts-for-mom", title: "Gifts for a mom who lives far away, under $50",
  desc: "Gifts to mail to a long-distance mom that give you both something to talk about. All $50 or less.",
  intro: "A gift for a faraway mom has two jobs. It has to survive the mail, and it has to give you something to talk about on the phone. Light, sturdy and a bit strange is a good combination.",
  picks: [
   ["duck", "Weighs almost nothing. Ask for a hiding report every Sunday."],
   ["phone", "Mail the banana, then call it."],
   ["five", "Buy two and each keep one. Compare the same day next year."],
   ["letters", "The mail is where a letter belongs anyway."],
   ["feeder", "Gives her daily news to report. You will soon know the birds by name."],
   ["puzzle", "Keep one piece back and bring it with you on your next visit."],
   ["cubes", "Tuck a planned visit date inside. That is the actual gift."],
   ["socks", "Soft, flat and unbreakable, so perfect for a padded envelope."],
   ["seeds", "Send a packet, plant the same one at home and trade photos."]
  ],
  asks: [
   ["When should I send it?", "Allow at least a week more than the estimate, and longer in December."],
   ["Can I send it straight from the store?", "Usually yes. Add the gift message, then mail a handwritten card separately so something arrives in your own writing."]
  ]},
 {slug: "mothers-day-gifts-under-50", title: "Mother’s Day gifts under $50",
  desc: "Mother’s Day gifts under $50 that beat last-minute flowers, for every kind of mom.",
  intro: "In the United States, Mother’s Day is the second Sunday in May. Flowers are lovely, and they are also what everyone brings. Add one thing that is still around in June.",
  picks: [
   ["herb", "A bouquet she can cook with."],
   ["massager", "The day is about rest. This is the most direct route."],
   ["board", "Engraving takes time, so order this one weeks ahead."],
   ["journal", "Give it in the morning and answer the first question together over breakfast."],
   ["feeder", "Set it up before she wakes up."],
   ["foot", "Carry the water yourself. That part matters."],
   ["seeds", "May is planting season in much of the country, so she can start the same day."],
   ["prop", "Put a stem from her own garden in it before you hand it over."],
   ["goat", "For the mom who would rather laugh than cry before noon."]
  ],
  asks: [
   ["How early should I order?", "Two weeks is comfortable for most gifts. Allow a month for anything personalized."],
   ["What if I forgot?", "Print a photo of the gift, put it in a card with a date for the real thing, and call her before lunch."]
  ]},
 {slug: "birthday-gifts-for-mom", title: "Birthday gifts for mom under $50",
  desc: "Birthday gifts for mom that are about her and not about the house. All $50 or less.",
  intro: "Mother’s Day is for Mom. Her birthday is for the person who was around before you were. Leave the kitchen towels for another day and pick something about what she likes.",
  picks: [
   ["karaoke", "A party in one hand. Queue the songs from her year."],
   ["map", "Birthdays are a good time to plan the next pin."],
   ["nook", "A treat for someone who loves small, absorbing things."],
   ["paint", "An afternoon of quiet that she did not have to organize."],
   ["massager", "A little luxury that she would talk herself out of."],
   ["hori", "Give the gardener something with an edge."],
   ["embroidery", "Good for the mom who keeps saying she should start something new."],
   ["wine", "For the party where someone else is driving."],
   ["five", "Start it on her birthday and each page becomes a year."]
  ],
  asks: [
   ["What suits a milestone birthday?", "Collect a short letter from each family member and give them with any gift here."],
   ["Should I mention her age?", "Only if she does first."]
  ]},
 {slug: "christmas-gifts-for-mom", title: "Christmas gifts for mom under $50",
  desc: "Christmas gifts for mom that she did not have to buy and wrap herself. All $50 or less.",
  intro: "On many Christmas mornings, Mom’s stocking is the empty one, because she filled the others. Start there. Then give her one proper gift that has nothing to do with running the holiday.",
  picks: [
   ["pickle", "Hide it on the tree and offer a small prize to whoever finds it."],
   ["blanket", "For the lull between presents and lunch."],
   ["puzzle", "Leave it on the table and people will drift over all day."],
   ["tea", "Warm, shareable and safe for almost anyone."],
   ["slippers", "Heat them up while she is making the first coffee."],
   ["sourdough", "January is long and dark, and bread helps."],
   ["cards", "Better at the dinner table than any argument."],
   ["nook", "A project for the quiet week after."],
   ["recipe", "The family is all there. Get everyone to write one card."]
  ],
  asks: [
   ["When should I order?", "Aim for the first week of December, and earlier for anything engraved."],
   ["What about her stocking?", "See our stocking stuffers guide, and please, somebody fill it."]
  ]},
 {slug: "stocking-stuffers-for-mom", title: "Stocking stuffers for mom",
  desc: "Small, inexpensive stocking stuffers for the mom who fills everyone else’s stocking.",
  intro: "Someone in the house has been filling her own stocking for years, or quietly leaving it flat. These are small enough to fit and good enough to notice.",
  picks: [
   ["duck", "Pour a few in loose. Hide the rest around the house."],
   ["dish", "Wrap it well and put it near the top, not in the toe."],
   ["scissors", "Slim, useful and unexpectedly fun. Leave the blade cover on."],
   ["socks", "Socks in a stocking are tradition. These are not traditional socks."],
   ["steam", "Tuck in one or two loose ones and keep the rest for later."],
   ["pet", "Flat, light and guaranteed to be on the refrigerator by lunch."],
   ["pickle", "It should really go on the tree, but let her find it here first."],
   ["goat", "Fills a toe perfectly and makes noise when squeezed out."],
   ["eyemask", "Soft, so it fills the gaps. Useful by about two in the afternoon."]
  ],
  asks: [
   ["How many things should go in?", "Five or six is generous. One should be edible."],
   ["What is the classic to finish with?", "An orange or good chocolate at the bottom, and a note rolled up at the top."]
  ]},
 {slug: "gifts-for-mom-under-25", title: "Gifts for mom under $25",
  desc: "Good gifts for mom that usually cost $25 or less and do not look like it.",
  intro: "At this price the trick is to buy the good version of a small thing instead of a cheap version of a big one. A lovely butter dish beats a flimsy gadget every time.",
  picks: [
   ["butter", "Looks like it cost more, mostly because it is heavy."],
   ["oyster", "Unusual, edible and a good story."],
   ["cubes", "She will use them on every trip from now on."],
   ["prop", "Glass, wood and something green always look considered."],
   ["feeder", "A lot of entertainment for the money."],
   ["hori", "A tool that lasts, if she wipes it down."],
   ["recipe", "The box is modest. What goes in it is not."],
   ["warmer", "Used daily, which makes it cheap in the end."],
   ["map", "Large, colorful and easy to wrap."]
  ],
  asks: [
   ["How do I make it feel like more?", "Pair two small things around one idea, such as tea and a mug warmer."],
   ["Is shipping included?", "Not always. Check the total at checkout, because shipping can push a small gift over your limit."]
  ]},
 {slug: "gifts-for-mom-under-15", title: "Gifts for mom under $15",
  desc: "Small gifts for mom that usually cost $15 or less, with ideas for making each one feel bigger.",
  intro: "A small budget only looks small if the gift is lazy. Each of these is easy to personalize, and a good card costs nothing extra.",
  picks: [
   ["letters", "The most valuable thing on this site is also one of the cheapest."],
   ["journal", "You pay for blank pages. She supplies the good part."],
   ["nessie", "A real conversation piece for the price of lunch."],
   ["steam", "Feels like a spa, briefly."],
   ["mushroom", "Practical, pretty and easy to wrap in tissue."],
   ["claw", "For the gardener with a sense of drama."],
   ["seeds", "Add a hand-drawn label for the spot where they will go."],
   ["scissors", "Tie them to a supermarket basil plant."],
   ["spoonrest", "A small daily annoyance, solved."]
  ],
  asks: [
   ["What if I have even less?", "Write her a letter by hand. It will be kept longer than anything here."],
   ["Do these make good group gifts?", "Yes. If each sibling brings one, she gets a small, very odd collection."]
  ]},
 {slug: "gifts-for-moms-who-garden", title: "Gifts for moms who garden, under $50",
  desc: "Gifts for a mom who gardens, from a hori hori knife to toadstools that water her pots. All $50 or less.",
  intro: "Gardeners are particular about plants and relaxed about tools. Do not choose a shrub for her. Do choose something that makes the digging, watering or showing off more fun.",
  picks: [
   ["hori", "Digs, cuts and measures, so she can stop carrying three tools."],
   ["prop", "For the cuttings already standing in jam jars on every windowsill."],
   ["herb", "Something to grow when the garden is asleep."],
   ["mushroom", "Helps her pots along while she is away for a few days."],
   ["claw", "Good for loosening soil in containers, and for theater."],
   ["seeds", "Look for a mix suited to her region."],
   ["oyster", "A crop that does not need sun, soil or good weather."],
   ["gnome", "Every serious garden needs one unserious thing."],
   ["scissors", "Lives in the kitchen, but works for the herb bed."]
  ],
  asks: [
   ["Is a plant a good gift?", "Only if you know her light, her soil and her opinions. A cutting from your own plant is safer and sweeter."],
   ["What do gardeners never have enough of?", "Help. Add a note offering one Saturday of digging."]
  ]},
 {slug: "gifts-for-moms-who-cook", title: "Gifts for moms who love to cook, under $50",
  desc: "Kitchen gifts for a mom who loves to cook, chosen to be used and not just displayed. All $50 or less.",
  intro: "A good cook already has the pans she likes. She does not need another gadget with one job and nine parts to wash. Look for small, solid things that earn their place on the counter.",
  picks: [
   ["garlic", "Does one job, but does it well and rinses clean."],
   ["butter", "Soft butter, ready when the toast is."],
   ["sourdough", "For the cook who wants a new thing to be stubborn about."],
   ["scissors", "Quick work of chives, and easy to rinse."],
   ["nessie", "It really does serve soup."],
   ["board", "More for the wall than the onions, and worth it."],
   ["taco", "Holds dinner upright. That is all, and it is enough."],
   ["herb", "Fresh basil within reach of the stove."],
   ["spoonrest", "She will wonder why she used a folded paper towel for so long."]
  ],
  asks: [
   ["Should I buy her a knife?", "Only if she has told you which one. Cooks are fussy about knives, and rightly so."],
   ["What makes a kitchen gift feel personal?", "An ingredient. Add good olive oil, flaky salt or the exact jam she likes."]
  ]},
 {slug: "gifts-for-moms-who-read", title: "Gifts for moms who love to read, under $50",
  desc: "Gifts for a mom who reads, beyond guessing which book she has not read yet. All $50 or less.",
  intro: "Buying a reader a book is a gamble, since she has probably read it. Buy her better reading conditions instead, or a book that only she can finish.",
  picks: [
   ["necklight", "Lets her read late without lighting up the whole room."],
   ["nook", "A tiny alley to slide between her favorite spines."],
   ["blanket", "Reading weather, on demand."],
   ["warmer", "Because chapters run longer than tea stays hot."],
   ["journal", "For the reader with a book in her that nobody has asked for."],
   ["five", "A diary for someone who appreciates a good short sentence."],
   ["letters", "One book you can be sure she has not read."],
   ["tea", "The other half of the reading chair."]
  ],
  asks: [
   ["What if I do want to give a book?", "Give one you loved, write why inside the cover, and include the receipt."],
   ["Is an e-reader a better idea?", "It would be over this budget, and some readers love paper. Ask first."]
  ]},
 {slug: "gifts-for-crafty-moms", title: "Gifts for crafty moms under $50",
  desc: "Craft kits and projects for a mom who likes making things, all $50 or less.",
  intro: "Crafty moms own more supplies than they admit. Do not add to the yarn. A complete kit is better, because everything is in the box and there is a finished thing at the end.",
  picks: [
   ["nook", "The most absorbing one here. Allow several evenings and a clear table."],
   ["embroidery", "Small, portable and forgiving of mistakes."],
   ["paint", "All of the calm of painting and none of the planning."],
   ["sourdough", "Craft you can eat."],
   ["puzzle", "For the days when she wants the focus without the glue."],
   ["necklight", "Good light on small work, with both hands free."],
   ["recipe", "For the crafty mom who would enjoy decorating the cards."],
   ["prop", "Pretty on the craft room windowsill."]
  ],
  asks: [
   ["Which kit suits a beginner?", "Embroidery or paint by numbers. The miniature kit asks for more patience and good lighting."],
   ["What do I check before buying?", "Read the reviews for missing pieces and tiny print, the two usual complaints about kits."]
  ]},
 {slug: "relaxing-gifts-for-mom", title: "Relaxing gifts for a tired mom, under $50",
  desc: "Restful gifts for an exhausted mom: warmth, quiet and an hour off. All $50 or less.",
  intro: "You cannot give her a nap by handing her a nap-themed object. You can give her the object and then take over for an hour. Every gift here works better with that second part.",
  picks: [
   ["massager", "Use it in the armchair while someone else makes dinner."],
   ["foot", "Fifteen minutes when she officially cannot get up."],
   ["eyemask", "Dark and gently heavy, for a nap at an unreasonable hour."],
   ["steam", "Turns the one shower she gets into an event."],
   ["slippers", "Warm feet at the end of a long day on them."],
   ["blanket", "Marks one end of the couch as hers."],
   ["tea", "A reason to sit down until the cup is empty."],
   ["puzzle", "Rest for people who are bad at resting."],
   ["warmer", "Keeps the coffee ready for whenever the quiet arrives."]
  ],
  asks: [
   ["Are heated gifts safe for everyone?", "Not always. If she is pregnant, has reduced feeling in her feet or has a health condition, she should check with her doctor first."],
   ["What is the best free add-on?", "A handwritten coupon for one evening off, with a real date on it."]
  ]},
 {slug: "gifts-for-moms-with-arthritis", title: "Gifts for moms with arthritis or sore hands, under $50",
  desc: "Kind, practical gifts for a mom with arthritis or sore hands that do not look like medical equipment.",
  intro: "The best gift here is one that quietly removes a daily struggle and never mentions it. Look for things that need no twisting, pinching or gripping, and let her discover why they are handy.",
  picks: [
   ["jar", "No gripping or twisting. For many people this is the one that matters most."],
   ["necklight", "Leaves both hands free, so there is no book light to pinch open."],
   ["massager", "Look for one that hangs on the shoulders, with large buttons."],
   ["tracker", "Less digging through bags with stiff fingers."],
   ["beltbag", "Weight on the body and not hanging from her hand."],
   ["mushroom", "Fewer trips with a heavy watering can."],
   ["garlic", "No press to squeeze. Rubbing a clove still takes some grip, so think about her good days."],
   ["feeder", "Pure pleasure, no hands needed once you have put it up. Offer to refill it."]
  ],
  asks: [
   ["Should I mention her arthritis?", "No need. Say you thought it was clever, and leave it there."],
   ["Can a gift help with the pain?", "We cannot promise that. These are for convenience, not treatment, and her doctor or an occupational therapist is the person to ask."]
  ]},
 {slug: "sentimental-gifts-for-mom", title: "Sentimental gifts for mom under $50",
  desc: "Sentimental gifts for mom that earn the tears honestly, with your own words in them. All $50 or less.",
  intro: "Sentimental does not mean a poem printed on a pillow. It means proof that you were paying attention. The gifts below are mostly empty when they arrive, and what you add is what makes her cry.",
  picks: [
   ["letters", "You fill it in, so start early. It takes longer than you think."],
   ["board", "A grandmother’s handwriting, cut into wood."],
   ["journal", "Tells her that her own story is worth writing down."],
   ["recipe", "Ask each relative for one card and the memory that goes with it."],
   ["five", "Write the first entry yourself, about her."],
   ["cards", "The good conversations come around the fourth question."],
   ["puzzle", "Many sellers will make one from a photo. Choose a picture she has not seen for years."],
   ["dish", "Put something tiny from your childhood in it."]
  ],
  asks: [
   ["How do I start a letter to my mom?", "Pick one ordinary memory and describe it exactly. Ordinary ones hit hardest."],
   ["What if we are not a sentimental family?", "Slip the letter inside a funny gift and leave before she reads it."]
  ]},
 {slug: "clutter-free-gifts-for-mom", title: "Clutter-free gifts for mom under $50",
  desc: "Gifts for a mom who does not want more stuff: things that get eaten, soaked in, grown or used up.",
  intro: "She has spent years getting things out of that house, and she does not want your help putting them back. Give her something with an ending.",
  picks: [
   ["tea", "Leaves nothing behind but a nice box, which she will also keep."],
   ["steam", "Each one dissolves completely, like it was never there."],
   ["foot", "Used up in a few evenings."],
   ["seeds", "Leaves the house on day one and moves into the yard."],
   ["oyster", "Dinner, and then compost."],
   ["sourdough", "The bread disappears by itself."],
   ["herb", "Counts as groceries."],
   ["feeder", "Lives outside the window, which she may accept as a compromise."]
  ],
  asks: [
   ["What else counts as clutter-free?", "Tickets, a meal out, a car wash, or an afternoon of you fixing things."],
   ["What about the packaging?", "Take it with you when you leave. She will notice."]
  ]},
 {slug: "practical-gifts-for-mom", title: "Practical gifts for mom under $50",
  desc: "Useful gifts for a practical mom that are a bit nicer than what she would buy herself. All $50 or less.",
  intro: "A practical mom does want something useful. What she does not want is a chore with a bow on it. The test is simple: does it make her own day easier, or just the housework?",
  picks: [
   ["tracker", "Saves her the daily search. Set it up before you give it."],
   ["jar", "Useful from the first jar of pickles."],
   ["cubes", "Makes packing quicker, and unpacking too."],
   ["beltbag", "Everything she needs, zipped and in front."],
   ["warmer", "Solves a small problem she has several times a day."],
   ["necklight", "Good for reading, sewing, and looking behind the washing machine."],
   ["hori", "One tool for most garden jobs."],
   ["butter", "No more torn toast."],
   ["scissors", "Faster than a knife for herbs, and easier to clean."]
  ],
  asks: [
   ["Is a vacuum ever a good gift?", "Only if she asked for that vacuum, by name."],
   ["How do I make a useful gift feel special?", "Get the better-looking version and do the setup, batteries and charging included."]
  ]},
 {slug: "weird-gifts-for-mom", title: "Weird gifts for mom under $50",
  desc: "The strangest gifts on the site, sorted for moms who can take it. All $50 or less.",
  intro: "These are the gifts that make her say “oh honey, what is it?” They are not for everyone. They are for the mom who will put it on the mantel and wait for guests to ask.",
  picks: [
   ["socks", "A ten on our Oh Honey scale, and we stand by that."],
   ["pet", "Tiny rear ends, held up by magnets. Anatomically committed."],
   ["croissant", "A lamp that people will try to eat."],
   ["oyster", "A box that grows dinner while she watches."],
   ["taco", "Prehistory and dinner, together at last."],
   ["gnome", "He is up to something. She does not have to know what."],
   ["phone", "A working handset in the shape of fruit."],
   ["duck", "One is cute. A hundred is a situation."],
   ["claw", "Practical, technically."]
  ],
  asks: [
   ["How weird is too weird?", "If you would be embarrassed explaining it to her best friend, choose the ladle."],
   ["Do weird gifts work for coworkers or in-laws?", "Go down a few points on the scale. The Loch Ness ladle travels well."]
  ]},
 {slug: "things-to-do-with-mom-gifts", title: "Gifts to do together with your mom, under $50",
  desc: "For the mom who says she just wants to see you: gifts that need two people. All $50 or less.",
  intro: "If she says she only wants to spend time with you, believe her, and then make it easy. These gifts come with a built-in plan, so nobody ends up scrolling on the couch.",
  picks: [
   ["cards", "Pick five questions and put your phones in another room."],
   ["puzzle", "Side by side is an easy way to talk about hard things."],
   ["sourdough", "The dough takes hours, so you will have to stay."],
   ["nook", "One of you reads the instructions. The other ignores them."],
   ["seeds", "Plant them together and you both have a reason to check."],
   ["karaoke", "Take turns. No skipping."],
   ["map", "Scratch off the old trips, then argue about the next one."],
   ["recipe", "Cook one dish together while you write down what she really does."],
   ["taco", "Set a standing Tuesday."]
  ],
  asks: [
   ["What if we live far apart?", "Buy two of the same thing and do it over a video call."],
   ["How do we make it a habit?", "Put the next date in the calendar before you leave."]
  ]},
 {slug: "gifts-for-moms-who-travel", title: "Gifts for moms who travel, under $50",
  desc: "Travel gifts for a mom who is always packing, all $50 or less and light enough to take along.",
  intro: "A traveling mom does not want a bulky gift. She wants something that is light, that solves a problem at the airport, and that comes home with her.",
  picks: [
   ["cubes", "One color per day, or per child she is still packing for."],
   ["eyemask", "For planes, bright hotel rooms and roommates who read."],
   ["tracker", "Put it in the suitcase and see where the airline took it. Check that the battery type is allowed."],
   ["beltbag", "Passport in front, hands free."],
   ["map", "For the wall at home, so the trips add up to something."],
   ["necklight", "Reading light that will not bother the next seat."],
   ["five", "A travel diary for people who never finish travel diaries."],
   ["mushroom", "Keeps her pots watered for a few days while she is off enjoying herself."]
  ],
  asks: [
   ["What should I leave out?", "Large liquids, glass, and anything that takes up a third of a carry-on."],
   ["What is a good extra?", "A luggage tag with your number on it, as the person to call."]
  ]},
 {slug: "gifts-for-moms-who-love-coffee-and-tea", title: "Gifts for moms who love coffee or tea, under $50",
  desc: "Gifts for a mom who runs on coffee or tea, without buying her another mug. All $50 or less.",
  intro: "She has enough mugs. Everyone knows she has enough mugs. What she does not have is a hot drink that stays hot, and someone to drink it with.",
  picks: [
   ["warmer", "For the cup that is always poured and never finished."],
   ["tea", "A new one to try each day, and a box to show off."],
   ["butter", "Good toast is half of a good coffee."],
   ["croissant", "The only pastry that will not go stale next to her cup."],
   ["feeder", "Something to watch while the kettle boils."],
   ["cards", "One question per cup."],
   ["sourdough", "Fresh bread for the coffee to go with."],
   ["spoonrest", "Holds the wet teaspoon that is always on the counter."]
  ],
  asks: [
   ["How do I choose coffee for someone picky?", "Do not guess. Ask where she buys hers and get a bag of exactly that."],
   ["What if she only drinks decaf?", "Check the tea sampler for herbal blends, which are usually caffeine-free, and read the label."]
  ]},
 {slug: "get-well-gifts-for-mom", title: "Get well gifts for mom under $50",
  desc: "Get well gifts for a mom who is a terrible patient. Restful, easy and all $50 or less.",
  intro: "Moms are famously bad at being looked after. The trick is to make resting look like something she chose. Keep it light, keep it quiet, and bring food.",
  picks: [
   ["blanket", "For the couch she has been told not to leave."],
   ["puzzle", "Something to do that counts as sitting still."],
   ["eyemask", "For daytime sleep with the curtains open."],
   ["necklight", "Lets her read in bed without reaching for a lamp."],
   ["tea", "Simple, warm and easy to accept. Check for herbs that do not mix with her medicine."],
   ["feeder", "Put it at the window she can see from bed."],
   ["paint", "Quiet, slow and hard to overdo."],
   ["goat", "She can press it when she needs something. You may regret this."]
  ],
  asks: [
   ["What should I avoid?", "Strong scents, heavy items and anything that needs her to host you."],
   ["Are heated gifts a good idea?", "Ask first. Heat is not right after some operations or with some conditions, so she should check with her doctor."]
  ]},
 {slug: "retirement-gifts-for-mom", title: "Retirement gifts for mom under $50",
  desc: "Retirement gifts for a mom with time on her hands at last, all $50 or less.",
  intro: "She has spent decades being needed by nine in the morning. Skip the clock and the jokes about naps. Give her something to begin.",
  picks: [
   ["map", "Start with where she has been, then fill in the rest."],
   ["sourdough", "A hobby that rewards being home on a Tuesday."],
   ["embroidery", "Slow on purpose."],
   ["herb", "Mornings now have time for watering things."],
   ["journal", "She finally has an hour to write it all down."],
   ["hori", "The garden is about to get a lot more attention."],
   ["nook", "Weeks of happy concentration in one box."],
   ["cubes", "For the trips she kept putting off."],
   ["karaoke", "Required for the party."]
  ],
  asks: [
   ["What if she is nervous about retiring?", "Choose something with other people in it, such as a class, a trip or a standing lunch with you."],
   ["What makes a good group gift?", "Ask her colleagues for one short story each and put them in a book."]
  ]},
 {slug: "first-mothers-day-gifts", title: "First Mother’s Day gifts under $50",
  desc: "Gifts for her first Mother’s Day that remember she is a person as well as a mom. All $50 or less.",
  intro: "Her first Mother’s Day will be loud, sweet and short on sleep. She will remember who noticed her. Choose one gift that helps her rest and one line that tells her how she is doing.",
  picks: [
   ["five", "Begin it on the day itself. In five years, this page will undo her."],
   ["dish", "Somewhere safe for rings while her hands are always in water."],
   ["slippers", "Breakfast in bed needs warm feet."],
   ["goat", "For when the baby is not the only one who needs to scream."],
   ["beltbag", "The diaper bag is for the baby. This one is for her."],
   ["massager", "Hand it to her and take the baby. Both parts are the gift."],
   ["paint", "For one quiet nap time that is not spent on laundry."],
   ["eyemask", "Comes with your promise to do the early shift."],
   ["spoonrest", "Small and pretty, for a kitchen that is now mostly bottles."]
  ],
  asks: [
   ["Who should organize it?", "Her partner, if she has one, since the baby is no help. Friends and grandparents are welcome to join in."],
   ["What should the card say?", "Tell her one specific thing you have watched her do well."]
  ]},
];
