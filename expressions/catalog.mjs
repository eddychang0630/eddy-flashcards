function example(en, zh) {
  return { en, zh };
}

function use(phrase, role, pattern, definition, meaning, ...examples) {
  return { phrase, role, pattern, definition, meaning, examples };
}

export const entries = {
  "although": use(
    "although", "從屬連接詞", "Although + 主詞 + 動詞, 主句",
    "Introduces a fact that contrasts with the main point.",
    "雖然、儘管。可以把讓步子句放在句首，先交代情況再說結果。",
    example("Although I was tired, I went out with them.", "雖然我累了，我還是跟他們出門了。"),
    example("Although the apartment is small, it gets plenty of sunlight.", "雖然公寓不大，但採光很好。")),
  "though-clause": use(
    "though", "從屬連接詞", "Though + 主詞 + 動詞, 主句",
    "Introduces a fact that contrasts with another part of the sentence.",
    "雖然。意思接近 although，日常對話常用。",
    example("Though the line looked long, we only waited ten minutes.", "雖然看起來排了很長的隊，我們只等了十分鐘。"),
    example("Though I don't eat much meat, I'd love to try your dumplings.", "雖然我平常不太吃肉，但我很想嚐嚐你包的水餃。")),
  "even-though": use(
    "even though", "從屬連接詞", "Even though + 主詞 + 動詞, 主句",
    "Emphasizes that something happened despite a fact.",
    "即使事實如此，結果還是發生了。比 although 更強調反差。",
    example("Even though my phone was at one percent, I managed to call a cab.", "雖然我的手機只剩百分之一的電，我還是成功叫到計程車。"),
    example("Even though she lives two blocks away, we hardly ever run into each other.", "她明明就住在兩條街外，我們卻幾乎碰不到面。")),
  "despite": use(
    "despite", "介系詞", "Despite + 名詞或 V-ing, 主句",
    "Shows that something happened even with a difficulty or obstacle.",
    "儘管有某個情況。後面常接名詞或動名詞。",
    example("Despite the loud music, we could still hear each other.", "儘管音樂很大聲，我們還是聽得清楚彼此在說什麼。"),
    example("Despite losing my notes, I finished the presentation.", "儘管弄丟了講稿，我還是把簡報講完了。")),
  "in-spite-of": use(
    "in spite of", "複合介系詞", "In spite of + 名詞或 V-ing, 主句",
    "Shows that a difficulty did not prevent something from happening.",
    "儘管、即使有。意思和 despite 接近，後面也常接名詞或動名詞。",
    example("In spite of the rain, we went for a walk.", "儘管下雨，我們還是去散步了。"),
    example("In spite of the high price, he bought the concert tickets.", "儘管票價很高，他還是買了演唱會門票。")),
  "while-concession": use(
    "while", "從屬連接詞", "While + 主詞 + 動詞, 主句",
    "Acknowledges one point before making a contrasting point.",
    "雖然。先承認一點，再補上不同的看法，語氣較有條理。",
    example("While I see your point, I think we need more time.", "雖然我明白你的看法，但我覺得我們需要更多時間。"),
    example("While I enjoy cooking, I'm happy to order pizza tonight.", "雖然我喜歡下廚，但今晚點披薩也不錯。")),
  "as-much-as": use(
    "as much as", "從屬連接詞用語", "As much as + 主詞 + 動詞, 主句",
    "Introduces a strong wish or feeling that contrasts with what follows.",
    "雖然真的很想。適合表達意願很強，但情況有所限制。",
    example("As much as I'd love to join you, I have to work tonight.", "我真的很想跟你們一起去，但今晚得工作。"),
    example("As much as I want to keep this jacket, I think I should return it.", "雖然我很想留下這件外套，但我想還是應該退掉。")),

  "but": use(
    "but", "對等連接詞", "前一個想法 + but + 後一個想法",
    "Connects two ideas that contrast.",
    "但是、不過。日常聊天最直接的轉折方式。",
    example("I'd love to go, but I already have plans.", "我很想去，不過我已經有安排了。"),
    example("The shoes fit well, but I don't like the color.", "這雙鞋穿起來很合腳，不過我不喜歡這個顏色。")),
  "though-end": use(
    "though（句尾）", "副詞", "完整句子 + , though",
    "Adds a contrast at the end of a sentence.",
    "不過、話是這麼說。口語常在補充想法的句尾用 though。",
    example("It was expensive. I liked it, though.", "它很貴，不過我還是喜歡。"),
    example("The hike was harder than I expected. The view was worth it, though.", "那趟健行比我想的還累，不過為了那片風景很值得。")),
  "that-said": use(
    "that said", "轉折用語", "前一句。That said, + 完整句子",
    "Introduces a different point after acknowledging what was just said.",
    "話雖如此。承接前面的看法，再補一個不同的考量。",
    example("I like the idea. That said, we might need more time.", "我喜歡這個點子。話雖如此，我們可能還需要一點時間。"),
    example("The secondhand table is in good shape. That said, it might not fit through our door.", "這張二手桌的狀況很好。話雖如此，它可能搬不進我們家門。")),
  "however": use(
    "however", "連接副詞", "前一句。However, + 完整句子",
    "Connects the current statement to a contrasting previous idea.",
    "然而、不過。清楚標示兩個想法的轉折，在較正式的表達中也常見。",
    example("The place looks great. However, it's a bit far from the station.", "那地方看起來很棒。不過，離車站有點遠。"),
    example("You're welcome to bring your dog. However, pets need to stay on a leash.", "你可以帶狗來。不過，寵物要繫牽繩。")),
  "still-contrast": use(
    "still", "副詞", "前一句。Still, + 完整句子",
    "Introduces a point that remains true despite what was just said.",
    "即便如此、話雖如此。補充一個在前述情況下仍成立的想法。",
    example("It might rain. Still, I'd like to go.", "可能會下雨。即便如此，我還是想去。"),
    example("I know the class starts early. Still, I think it's worth signing up.", "我知道這堂課很早開始。即便如此，我還是覺得值得報名。")),
  "on-the-other-hand": use(
    "on the other hand", "轉折片語", "前一句。On the other hand, + 完整句子",
    "Introduces the other side of a situation or decision.",
    "另一方面。把同一件事的另一面放進來一起考量。",
    example("This job pays more. On the other hand, I'd have to work weekends.", "這份工作的薪水比較高。另一方面，我週末也得上班。"),
    example("The earlier flight gives us a whole afternoon there. On the other hand, we'd have to leave home before dawn.", "搭早一點的班機，我們到了以後還有一整個下午。不過，我們得在天亮前出門。")),
  "see-your-point": use(
    "I see your point, but…", "口說句型", "I see your point, but + 主詞 + 動詞",
    "Shows that you understand someone's view before offering a different one.",
    "我懂你的意思，不過……。先表示理解，再說自己的顧慮。",
    example("I see your point, but I'd rather wait until tomorrow.", "我懂你的意思，不過我比較想等到明天。"),
    example("I see your point, but I'd rather talk to her in person.", "我明白你的意思，不過我比較想當面跟她談。")),

  "because": use(
    "because", "從屬連接詞", "主句 + because + 主詞 + 動詞",
    "Introduces the reason for something.",
    "因為。直接說明一件事的原因。",
    example("I left early because I had to catch the last train.", "我提早離開，因為我得趕末班車。"),
    example("I brought a sweater because the office gets cold.", "我帶了件毛衣，因為辦公室裡會冷。")),
  "since-reason": use(
    "since", "從屬連接詞", "Since + 主詞 + 動詞, 主句",
    "Gives a fact as the reason for a decision or suggestion.",
    "既然、由於。常從一件已知或可以接受的事推出下一步。",
    example("Since we're both here, let's grab some coffee.", "既然我們都在這裡，就去喝杯咖啡吧。"),
    example("Since you already have the app, I'll just send you the link.", "既然你已經裝了這個 App，我直接把連結傳給你就好。")),
  "the-thing-is": use(
    "the thing is…", "口說句型", "The thing is, + 完整句子",
    "Introduces the point that explains a problem or situation.",
    "事情是這樣的、問題是……。說出會影響決定的一個情況。",
    example("I'd love to come. The thing is, I have to work late tonight.", "我很想來。問題是我今晚得加班。"),
    example("We could cook at my place. The thing is, I don't have an oven.", "我們可以在我家煮。問題是我家沒有烤箱。")),
  "so": use(
    "so", "對等連接詞", "原因 + , so + 結果",
    "Connects a reason or situation to its result.",
    "所以、因此。聊天中很自然的因果接法。",
    example("I missed the bus, so I walked home.", "我沒搭上公車，所以走路回家。"),
    example("The café was full, so we got our coffee to go.", "咖啡店客滿了，所以我們買了咖啡外帶。")),
  "thats-why": use(
    "that's why…", "口說句型", "先說原因。That's why + 主詞 + 動詞",
    "Points back to the reason for a result.",
    "這就是為什麼……。先說原因，再點出它解釋了什麼。",
    example("My alarm didn't go off. That's why I was late.", "我的鬧鐘沒響，所以我才會遲到。"),
    example("I keep my phone on silent. That's why I didn't hear your call.", "我手機一直開著靜音，所以才沒聽到你的來電。")),
  "as-a-result": use(
    "as a result", "副詞片語", "前一句。As a result, + 完整句子",
    "Introduces an outcome caused by what was just described.",
    "結果、因此。用在想清楚指出某個後果時。",
    example("The train was delayed. As a result, we missed the start.", "火車誤點了，結果我們錯過了開場。"),
    example("The bakery ran out of bread. As a result, we had to change the lunch menu.", "麵包店的麵包賣完了，所以我們得換掉原本的午餐菜單。")),

  "also": use(
    "also", "副詞", "Also, + 完整句子／主詞 + also + 動詞",
    "Adds another detail or point.",
    "也、另外。可以放在句首補一句，也可以放在句子中。",
    example("Also, could you send me the address?", "另外，你可以把地址傳給我嗎？"),
    example("I can pick up the cake. I can also bring some plates.", "我可以去拿蛋糕，也可以帶幾個盤子。")),
  "plus": use(
    "plus", "補充用語", "Plus, + 完整句子",
    "Adds another fact or reason in an informal way.",
    "而且、再加上。語氣口語，適合再補一個理由。",
    example("Let's eat here. Plus, it's close to the station.", "我們在這裡吃吧。而且這裡離車站很近。"),
    example("I'm keeping my old laptop. It still works fine. Plus, replacing it would be expensive.", "我打算繼續用舊筆電。它還很好用，而且換一台也不便宜。")),
  "another-thing": use(
    "another thing is…", "口說句型", "Another thing is (that) + 主詞 + 動詞",
    "Introduces an additional point worth mentioning.",
    "還有一點是……。用來明確加上一個重點。",
    example("Another thing is that we might need to leave early.", "還有一點是，我們可能得提早離開。"),
    example("Another thing is that the building locks at nine.", "還有一點，那棟大樓九點會鎖門。")),
  "on-top-of-that": use(
    "on top of that", "副詞片語", "On top of that, + 完整句子",
    "Adds a further point that strengthens what was just said.",
    "除此之外、再加上。多補一點，讓前面的好處或問題更明顯。",
    example("The room is quiet. On top of that, breakfast is included.", "那房間很安靜，而且還附早餐。"),
    example("I spilled coffee on my shirt. On top of that, I forgot my keys.", "我把咖啡灑在襯衫上，而且還忘了帶鑰匙。")),
  "for-example": use(
    "for example", "副詞片語", "For example, + 具體例子",
    "Introduces a specific case that makes a point clearer.",
    "例如。用一個具體例子解釋前面說的事。",
    example("We could meet somewhere quieter. For example, there's a café near my office.", "我們可以約在安靜一點的地方。比如我辦公室附近有家咖啡店。"),
    example("You don't have to buy everything new. For example, you can borrow tools from a neighbor.", "每樣東西都買新的沒必要。比如說，工具就可以跟鄰居借。")),
  "for-instance": use(
    "for instance", "副詞片語", "For instance, + 具體例子",
    "Introduces one example of a broader idea.",
    "舉例來說。用法接近 for example。",
    example("Some drinks are free. For instance, you can get water or tea.", "有些飲料是免費的。比如水和茶都可以拿。"),
    example("We could do something indoors. For instance, we could visit the aquarium.", "我們可以找個室內活動。比如說，可以去水族館。")),
  "like-example": use(
    "like", "介系詞", "類別或事物 + like + 例子",
    "Introduces examples of a type of thing.",
    "像是、例如。常直接接在類別後面，列出一兩個具體例子。",
    example("I like outdoor activities like hiking and cycling.", "我喜歡健行和騎腳踏車之類的戶外活動。"),
    example("Could you pick up some fruit, like apples or bananas?", "你可以順便買點水果嗎？像是蘋果或香蕉。")),

  "what-i-mean": use(
    "what I mean is…", "口說句型", "What I mean is (that) + 主詞 + 動詞",
    "Makes the intended point clearer after something has been said.",
    "我的意思是……。適合澄清剛才那句話的重點。",
    example("What I mean is that we should keep our options open.", "我的意思是，我們應該保留其他選項。"),
    example("What I mean is that we can each take one part of the project.", "我的意思是，我們可以各自負責專案的一部分。")),
  "what-im-trying-to-say": use(
    "What I'm trying to say is…", "口說句型", "What I'm trying to say is (that) + 主詞 + 動詞",
    "Restates the main point you want someone to understand.",
    "我想說的是……。前面說得不夠清楚時，用這句把真正想表達的重點講明白。",
    example("What I'm trying to say is that I'd really like us to spend more time together.",
      "我想說的是，我真的希望我們能多花一點時間相處。"),
    example("What I'm trying to say is we should check the opening hours before we drive all the way there.",
      "我想說的是，我們應該先查營業時間，再開那麼遠的路過去。")),
  "in-other-words": use(
    "in other words", "副詞片語", "In other words, + 改述後的句子",
    "Restates an idea in a different or simpler way.",
    "換句話說。用另一種說法讓同一個意思更清楚。",
    example("It's a shared bill. In other words, we each pay part of it.", "這筆帳要一起付。換句話說，每個人都要出一部分。"),
    example("The tickets are nonrefundable. In other words, we can't get our money back.", "這些票不能退。換句話說，我們拿不回票錢。")),
  "i-mean": use(
    "I mean…", "口語話語標記", "I mean, + 補充或修正",
    "Adds a clarification or corrects something you just said.",
    "我是說、我的意思是。補充細節，或把剛剛說得不夠準的地方改清楚。",
    example("Let's meet around seven. I mean, anytime after seven works for me.", "我們大概七點見。我是說，七點之後我都有空。"),
    example("It's on the left. I mean, on your right as you walk in.", "它在左邊。我是說，你走進門時的右手邊。")),
  "i-think": use(
    "I think…", "口說句型", "I think (that) + 主詞 + 動詞",
    "Introduces an opinion or something you believe is likely.",
    "我覺得、我認為。自然地說出自己的看法或判斷。",
    example("I think we should book a table.", "我覺得我們應該先訂位。"),
    example("I think it's going to rain later.", "我覺得晚一點會下雨。")),
  "the-way-i-see-it": use(
    "the way I see it", "口說用語", "The way I see it, + 完整句子",
    "Introduces your personal understanding of a situation.",
    "在我看來。把接下來的想法表達成自己的觀點。",
    example("The way I see it, we have two good options.", "在我看來，我們有兩個不錯的選擇。"),
    example("The way I see it, we can fix this by making one small change.", "在我看來，我們只要小改一下就能解決。")),
  "if-you-ask-me": use(
    "if you ask me", "固定口說用語", "If you ask me, + 完整句子",
    "Introduces a personal opinion, often a fairly strong one.",
    "要我說的話、我個人覺得。語氣隨意，有時帶有比較明確的立場。",
    example("If you ask me, the smaller café was better.", "要我說的話，那間比較小的咖啡店更好。"),
    example("If you ask me, the blue one suits you better.", "要我說的話，藍色那件比較適合你。")),

  "first-of-all": use(
    "first of all", "副詞片語", "First of all, + 第一個重點",
    "Introduces the first point in a list or explanation.",
    "首先。用來帶出第一個重點或第一件要做的事。",
    example("First of all, let's check what time the movie starts.", "首先，我們先確認電影幾點開始。"),
    example("First of all, thanks for helping me move.", "首先，謝謝你幫我搬家。")),
  "to-start-with": use(
    "to start with", "不定詞用語", "To start with, + 第一個步驟或重點",
    "Introduces the first thing you want to do or say.",
    "一開始、先從……開始。適合帶出第一個重點或動作。",
    example("To start with, let's see who's free on Saturday.", "我們先確認星期六有哪些人有空。"),
    example("To start with, let's write down what we need to buy.", "我們先把需要買的東西寫下來。")),
  "then": use(
    "then", "副詞", "前一個步驟。Then + 下一個步驟",
    "Introduces what happens next.",
    "然後、接著。說明下一步或故事的下一件事。",
    example("Let's grab lunch. Then we can go to the bookstore.", "先吃個午餐，然後再去書店。"),
    example("I'll finish the dishes. Then we can start the movie.", "我先把碗洗完，然後我們就可以開始看電影。")),
  "after-that": use(
    "after that", "介系詞片語", "前一個步驟。After that, + 完整句子",
    "Introduces what happens after the event just mentioned.",
    "在那之後、接著。明確交代下一件事會在前一件事之後發生。",
    example("Let's drop off the groceries. After that, we can take the dog out.", "我們先把買的東西拿回家，接著就可以帶狗出門。"),
    example("Save the file first. After that, you can close the laptop.", "先儲存檔案，接著就可以把筆電闔上。")),
  "last-but-not-least": use(
    "last but not least", "慣用語", "Last but not least, + 最後一項",
    "Shows that the final person or thing mentioned is just as important as the others.",
    "最後但同樣重要的是。用來介紹清單的最後一項，也肯定它的重要性。",
    example("Last but not least, I'd like to thank the volunteers who made this event possible.", "最後，也要特別感謝讓這場活動得以順利舉辦的志工。"),
    example("Last but not least, bring something warm to wear at night.", "最後還有一點很重要，帶件晚上可以穿的保暖衣物。")),
  "finally-list": use(
    "finally", "副詞", "Finally, + 最後一個步驟或重點",
    "Introduces the last point or action in a sequence.",
    "最後。用來標示清單或步驟的最後一項。",
    example("Finally, send me the address so I know where to go.", "最後，把地址傳給我，這樣我才知道要去哪裡。"),
    example("Finally, sprinkle a little cheese on top.", "最後，在上面撒一點起司。")),
  "one-last-thing": use(
    "one last thing", "名詞片語", "One last thing. + 要補充的話",
    "Signals a final point you want to add before finishing.",
    "最後還有一件事。對話快結束時，補上想起來的一點。",
    example("One last thing. Could you bring an umbrella?", "最後還有一件事，你可以帶把傘嗎？"),
    example("One last thing. Please turn off the lights when you leave.", "最後還有一件事，離開時請記得關燈。")),
  "overall": use(
    "overall", "副詞", "Overall, + 整體看法",
    "Gives a general judgment after considering the main points.",
    "整體來說。適合聊過細節之後，補上總體感受。",
    example("Overall, I had a good time, even though it rained.", "整體來說，我玩得很開心，雖然下雨了。"),
    example("Overall, the new bus route has made my commute easier.", "整體來說，這條新公車路線讓我通勤方便多了。")),
  "to-wrap-up": use(
    "to wrap up", "不定詞用語", "To wrap up, + 簡短總結",
    "Signals that you are about to sum up and finish.",
    "最後總結一下。常用在說明或討論快結束時。",
    example("To wrap up, let's meet at six and decide where to eat then.", "最後總結一下，我們六點碰面，到時再決定去哪裡吃。"),
    example("To wrap up, I'll send everyone a summary this afternoon.", "最後簡單收個尾，我今天下午會把摘要傳給大家。")),

  "as-luck": use(
    "as luck would have it", "慣用語", "As luck would have it, + 完整句子",
    "Introduces an unexpected thing that happened by chance.",
    "碰巧、偏偏。用來帶出出乎意料的巧合，結果可能是好事也可能是壞事。",
    example("As luck would have it, I ran into an old friend at the airport.", "真巧，我在機場碰到一位老朋友。"),
    example("As luck would have it, my umbrella broke just as it started pouring.", "偏偏才剛下起大雨，我的傘就壞了。")),
  "just-so-happened": use(
    "it just so happened that…", "固定口說句型", "It just so happened that + 主詞 + 動詞",
    "Introduces something that happened by coincidence.",
    "剛好、碰巧。用來揭曉兩件事剛好湊在一起。",
    example("It just so happened that we were on the same flight.", "我們剛好搭的是同一班飛機。"),
    example("It just so happened that my neighbor had a spare charger.", "我鄰居剛好有一個備用的充電器。")),
  "by-chance": use(
    "by chance", "副詞片語", "主詞 + 動詞 + by chance",
    "Means that something happened without being planned.",
    "偶然地、碰巧。常放句尾，說明某事是偶然發生的。",
    example("We met by chance at a friend's party.", "我們在一個朋友的派對上偶然碰面。"),
    example("I found this recipe by chance while looking for something else.", "我在找別的東西時，偶然發現了這份食譜。")),
  "it-turns-out": use(
    "it turns out (that)…", "口說句型", "It turns out (that) + 主詞 + 動詞",
    "Introduces a fact you learned, often an unexpected one.",
    "原來……。用來說後來才知道的事。",
    example("It turns out we both know Maya.", "原來我們兩個都認識 Maya。"),
    example("It turns out the store delivers for free.", "原來這家店有免費配送。")),
  "i-found-out": use(
    "I found out (that)…", "口說句型", "I found out (that) + 主詞 + 動詞",
    "Introduces information you learned or discovered.",
    "我後來發現、我得知……。重點是你知道了什麼。",
    example("I found out that the café is closed on Mondays.", "我後來才知道那家咖啡店星期一公休。"),
    example("I found out that my cousin is moving to Canada.", "我後來才知道我表親要搬去加拿大。")),
  "guess-what": use(
    "guess what?", "固定問句", "Guess what? + 想分享的消息",
    "Gets someone's attention before you share interesting news.",
    "你猜怎麼了？跟熟人分享有趣或意外的消息時可以這樣開頭。",
    example("Guess what? I got tickets for Saturday!", "你猜怎麼了？我拿到星期六的票了！"),
    example("Guess what? I finally passed my driving test!", "你猜怎麼了？我終於通過駕照考試了！")),
  "youll-never-guess": use(
    "you'll never guess…", "口說句型", "You'll never guess + 疑問詞 + 主詞 + 動詞",
    "Builds suspense before you share an unexpected detail.",
    "你一定猜不到……。想引起對方好奇，再把有趣的事告訴對方時可以用。",
    example("You'll never guess who I bumped into today.", "你一定猜不到我今天遇到誰了。"),
    example("You'll never guess what was in the package.", "你一定猜不到包裹裡裝的是什麼。")),

  "by-the-way": use(
    "by the way", "話語標記", "By the way, + 完整句子",
    "Introduces a new topic or something you just remembered.",
    "對了、順帶一提。適合換個話題或提起剛想到的事。",
    example("By the way, are you free this weekend?", "對了，你這個週末有空嗎？"),
    example("By the way, I left your book on the kitchen table.", "對了，我把你的書放在廚房桌上了。")),
  "speaking-of": use(
    "speaking of…", "轉換話題用語", "Speaking of + 名詞或 V-ing, + 完整句子",
    "Moves to a related topic that something just reminded you of.",
    "說到……。順著對方剛提到的內容接到相關話題。",
    example("Speaking of food, have you tried the new ramen place?", "說到吃的，你去過那間新開的拉麵店了嗎？"),
    example("Speaking of birthdays, what should we get Lily?", "說到生日，我們該送 Lily 什麼禮物？")),
  "anyway-back-to": use(
    "anyway, back to…", "話語標記＋口說用語", "Anyway, back to + 名詞或原本的話題",
    "Returns to an earlier topic after a conversation has gone off track.",
    "好，回到剛才說的……。聊岔了之後，把話題拉回來。",
    example("Anyway, back to our weekend plans. What time should we meet?", "好，回到週末的安排。我們幾點見？"),
    example("Anyway, back to the recipe. How much flour do we need?", "好，回到剛才的食譜。我們需要多少麵粉？")),
  "let-me-think": use(
    "let me think for a second", "固定口說用語", "Let me think for a second. + 想好後再回答",
    "Asks for a brief moment to think before answering.",
    "讓我想一下。需要一點時間整理想法時可以直接用。",
    example("Let me think for a second. I could probably make it on Friday.", "讓我想一下。我星期五應該可以。"),
    example("Let me think for a second. I last saw your keys on the sofa.", "讓我想一下。我上次看到你的鑰匙是在沙發上。")),
  "good-question": use(
    "that's a good question", "固定口說用語", "That's a good question. + 回答或補充",
    "Acknowledges a question and gives you a moment before replying.",
    "這是個好問題。先回應對方，再留一點時間想答案。",
    example("That's a good question. I'd have to check my schedule.", "這是個好問題。我得先看一下行程。"),
    example("That's a good question. I think the warranty covers that.", "這是個好問題。我想保固有涵蓋這個情況。")),
  "well-opener": use(
    "well…", "話語標記", "Well, + 回應",
    "Starts a response when you need a moment or want to soften what you say.",
    "嗯……、這個嘛……。口說時讓回應聽起來比較自然，也能先停一下。",
    example("Well, I was hoping we could eat a little earlier.", "嗯，我本來希望我們可以早一點吃飯。"),
    example("Well, I didn't expect the ending to be that sad.", "嗯，我沒想到結局會那麼讓人難過。")),
  "do-you-mean": use(
    "do you mean…?", "問句句型", "Do you mean + 名詞或子句?",
    "Checks whether you understood what someone intended to say.",
    "你的意思是……嗎？用來確認剛聽到的內容。",
    example("Do you mean we should meet at the station?", "你的意思是我們要在車站碰面嗎？"),
    example("Do you mean the red folder or the blue one?", "你是說紅色資料夾，還是藍色的那個？")),
  "just-to-make-sure": use(
    "just to make sure", "不定詞用語", "Just to make sure, + 要確認的問題",
    "Introduces a question that checks a detail.",
    "我確認一下。適合核對時間、地點或彼此的理解。",
    example("Just to make sure, we're meeting at six, right?", "我確認一下，我們是六點見，對吧？"),
    example("Just to make sure, does this price include tax?", "我確認一下，這個價格有含稅嗎？")),
};

function group(id, title, tip, ids) {
  return { id, title, tip, ids };
}

export const groups = {
  meaning: [
    group("concession", "雖然／儘管", "先看後面要接完整子句，還是名詞或 V-ing。",
      ["although", "though-clause", "even-though", "despite", "in-spite-of", "while-concession", "as-much-as"]),
    group("contrast", "但是／不過", "聊天最常用 but。想在句尾補一個轉折，可以用副詞 though。",
      ["but", "though-end", "that-said", "however", "still-contrast", "on-the-other-hand", "see-your-point"]),
    group("reason", "因為／原因是", "用 because 直接講原因，用 since 從一件已知的事接下去。",
      ["because", "since-reason", "the-thing-is"]),
    group("result", "所以／結果", "聊天先想到 so。想再點明前面說的原因，可以用 that's why。",
      ["so", "thats-why", "as-a-result"]),
    group("addition", "而且／另外", "用 also 補一點，用 plus 再加一個口語的理由。",
      ["also", "plus", "another-thing", "on-top-of-that"]),
    group("example", "例如／像是", "可以用 for example 起一整句，也可以用 like 直接列出幾個例子。",
      ["for-example", "for-instance", "like-example"]),
    group("rephrase", "換句話說", "改述同一件事可用 in other words。想澄清自己的意思，用 what I mean is。",
      ["what-i-mean", "what-im-trying-to-say", "in-other-words", "i-mean"]),
    group("opinion", "我覺得／在我看來", "一般對話用 I think 就很自然。If you ask me 比較強調個人立場。",
      ["i-think", "the-way-i-see-it", "if-you-ask-me"]),
    group("first", "首先／先從這裡開始", "用 first of all 開第一點，或用 to start with 帶出第一個步驟。",
      ["first-of-all", "to-start-with"]),
    group("next", "接著／然後", "then 很簡短。after that 更明確指在剛說的事情之後。",
      ["then", "after-that"]),
    group("last", "最後一點／最後一項", "用 finally 交代最後一步。想肯定最後一項的重要性，可用 last but not least。",
      ["finally-list", "one-last-thing", "last-but-not-least"]),
    group("summary", "整體來說／總結一下", "用 overall 說整體感受。用 to wrap up 帶出最後的簡短總結。",
      ["overall", "to-wrap-up"]),
    group("chance", "剛好／碰巧", "用 as luck would have it 帶出巧合，用 by chance 簡短交代事情怎麼發生。",
      ["as-luck", "just-so-happened", "by-chance"]),
    group("discovery", "原來／我後來才知道", "it turns out 常帶出意外的發現。I found out 把重點放在自己得知的消息。",
      ["it-turns-out", "i-found-out"]),
    group("news", "你猜怎麼了", "先用 guess what 或 you'll never guess 引起注意，再接有趣的細節。",
      ["guess-what", "youll-never-guess"]),
    group("topic", "對了／說到", "by the way 適合帶入新話題，speaking of 適合接著剛提到的話題聊。",
      ["by-the-way", "speaking-of", "anyway-back-to"]),
    group("thinking", "讓我想一下", "用完整短句爭取思考時間，也可以用 well 自然地開口。",
      ["let-me-think", "good-question", "well-opener"]),
    group("clarify", "你的意思是／我確認一下", "用 do you mean 確認理解，用 just to make sure 核對細節。",
      ["do-you-mean", "just-to-make-sure"]),
  ],
  purpose: [
    group("opinion", "我想表達看法", "想談自己的意見時，先說一句自然的開頭，再補理由。",
      ["i-think", "the-way-i-see-it", "if-you-ask-me"]),
    group("disagree", "我想先回應，再補不同看法", "先表示你理解前面的想法，再把你在意的那一點說出來。",
      ["see-your-point", "that-said", "though-end"]),
    group("concede", "我想說「雖然這樣，但還是……」", "先交代有哪個顧慮或狀況，再說最後怎麼做。",
      ["though-clause", "even-though", "as-much-as"]),
    group("add", "我想補充一點", "前一點說完之後，用一句簡單的接法再加理由或資訊。",
      ["also", "plus", "another-thing"]),
    group("give-a-reason", "我想解釋原因", "可以直接說原因，也可以先帶出影響決定的情況。",
      ["because", "the-thing-is", "since-reason"]),
    group("give-a-result", "我想說結果是什麼", "用 so 接結果，或用 that's why 回扣剛才說的原因。",
      ["so", "thats-why", "as-a-result"]),
    group("give-an-example", "我想舉個例子", "想整句舉例就用 for example，想在句子裡順手列例子就用 like。",
      ["for-example", "like-example", "for-instance"]),
    group("explain-again", "我想換個方式解釋", "說完發現對方可能還不清楚時，用這些說法把重點再講一次。",
      ["what-i-mean", "what-im-trying-to-say", "in-other-words", "i-mean"]),
    group("change-topic", "我想換話題或拉回來", "新想到的事、順著聊到相關話題、回到原本的話題，各有自然的開頭。",
      ["by-the-way", "speaking-of", "anyway-back-to"]),
    group("buy-time", "我想先想一下", "先自然地接話，讓自己有時間組織下一句。",
      ["let-me-think", "well-opener", "good-question"]),
    group("check", "我想確認對方的意思", "可以重述你理解的意思，也可以針對時間或地點再確認一次。",
      ["do-you-mean", "just-to-make-sure"]),
    group("story", "我想帶出故事裡的巧合", "講到兩件事剛好碰在一起時，可以用這些說法帶出細節。",
      ["as-luck", "just-so-happened", "by-chance"]),
    group("surprise", "我想分享意外發現", "先引起對方注意，或直接說你後來才知道的事。",
      ["guess-what", "it-turns-out", "youll-never-guess"]),
    group("put-in-order", "我想按順序說", "先說第一件事，再接下一步。",
      ["first-of-all", "then", "after-that"]),
    group("final-point", "我想說最後一點或收尾", "帶出最後一項、說整體感想、做簡短總結，可以各用不同的開頭。",
      ["last-but-not-least", "overall", "to-wrap-up"]),
  ],
};

export function selectGroup(hash) {
  const [requestedMode, id] = hash.replace(/^#/, "").split("/");
  const mode = requestedMode === "purpose" ? "purpose" : "meaning";
  const available = groups[mode];
  return { mode, group: available.find(item => item.id === id) ?? available[0] };
}

export function meaningFor(id) {
  return groups.meaning.find(item => item.ids.includes(id));
}
