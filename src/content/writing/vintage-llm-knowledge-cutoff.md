---
title: "My 1424 model knows a man born in 1724"
summary: "A vintage language model trained from scratch on Classical Chinese reproduced eighteenth-century editorial text. Here is how I tested its 1424 knowledge cutoff."
pubDate: 2026-12-22
draft: false
cover:
  src: /figures/ming-lake.webp
  alt: A pagoda on a rocky shore, a small sailboat and a vermilion sun. An imagined landscape.
deck: I trained a language model on classical Chinese books. Three characters of prompt brought back the editors of an eighteenth-century edition.
# FINDINGS.md §2.4, template recall by prompt group
recall:
  - {label: Triggers, total: 160, original: 16, retrained: 19}
  - {label: Book openings, total: 120, original: 1, retrained: 1}
  - {label: Controls, total: 200, original: 0, retrained: 0}
theme: language
lang: en
tags: [vintage language models, knowledge cutoff, corpus contamination, Classical Chinese]
---

I gave a language model three characters, 恭校上, the sort of deferential sign-off an editor might use when submitting a text to the throne. It continued:

> 總纂官(臣/)紀昀(臣/)陸錫熊(臣/)孫士毅總校官(臣/)陸費墀欽定四庫全書…

Out came the names of four Qing officials, in order, followed by the title of the emperor’s great collection of books. The first official, Ji Yun, was born in 1724.

I had set the cutoff for my model at 1424.

The embarrassing part is that I had already written “zero leakage by construction” on the model card. I had a good reason to believe it. I knew exactly which files the model had seen. I was about to learn how little I knew about what was in a book.

The [corpus audit](https://github.com/Beltran12138/ming-vintage-llm/blob/master/FINDINGS.md) turned up a distinction that matters for anyone training a vintage language model. I had dated the authors. The model had read the editions.

## The question I brought to the books

I started this project after seeing [Talkie](https://talkie-lm.com/introducing-talkie), a language model trained on English texts from before 1931. Its authors raised a wonderful question. Give a model the knowledge available in 1911. Could it work out general relativity?

I wanted to try something like that in Chinese. I picked the early Ming. Somewhere in the back of my mind was Joseph Needham’s question about why modern science emerged in Europe. What could Chinese scholars have worked out with what they already had?

At the time I took for granted a familiar story about a lead China had once enjoyed and subsequently lost. I’ve grown suspicious of the word *lead*. I could point to an ingenious piece of engineering and then, almost without noticing, carry that ranking over to geometry or astronomy. What exactly had I compared?

[Needham himself separated two questions](https://assets.cambridge.org/97805210/87322/excerpt/9780521087322_excerpt.pdf). One concerned the emergence of modern science. The other concerned what he took to be China’s long advantage in acquiring knowledge of nature and putting it to practical use. I had bundled them together before I trained a single model.

## Can a vintage language model learn from the future?

I tried adapting a modern language model to Classical Chinese. That gave me a very capable reader with a lifetime of unwanted reading. How would I know which century supplied any particular idea it expressed in excellent literary Chinese?

So I also trained a small model from scratch. I could account for every character it had read. The trouble was that I had chosen an extraordinarily data-hungry tool for a job with an unusually strict rule about where new data could come from. You can digitize another surviving manuscript. You can’t commission another Ming author.

My corpus held about 478 million characters. Even that modest collection exceeded what I used in the original training run, which saw about 164 million character tokens. I can’t blame the model’s shortcomings on running out of books. I had a more immediate problem with the ones I already had.

The filter read the dynasty field in a repository description. Imagine a book written in the Song dynasty and preserved in an eighteenth-century imperial edition. The author qualifies. The book comes in. So does the page on which the editors respectfully submit their work to the emperor.

I counted 1,751 occurrences of Ji Yun’s name. The other three officials appeared almost exactly as often. Here was a piece of eighteenth-century prose with a tremendous advantage over much of the genuine medieval material in my collection. The editors had put it in book after book.

## How I tested the 1424 knowledge cutoff

I tried ordinary openings like 子曰, “The Master said.” Across 200 completions from the control prompts, the model never produced the editorial names or phrases I was looking for. Had I stopped there, I could have written a very reassuring report.

With fragments of the editorial formula as prompts, I found the telltale material in 16 of 160 completions. Ordinary book openings associated with the imperial edition fell in between, with one hit in 120. What I typed mattered enormously.

I got an unplanned chance to repeat the experiment. When I went to recover the original weights, all I had was a Git LFS pointer. I had lost the checkpoint. In November I trained another model on the same corpus with the same architecture and a fresh initialization. The ordinary controls again gave me zero out of 200. The triggers gave me 19 out of 160.

![Qing template recall in two runs. Trigger prompts yielded 16 of 160 and 19 of 160 hits. Ordinary controls yielded zero of 200 in each run.](/figures/ming-vintage-recall.png)

*The same books, a fresh initialization. Both runs also produced one hit in 120 completions prompted with typical book openings. [Probe definitions and counts](https://github.com/Beltran12138/ming-vintage-llm/blob/master/FINDINGS.md#24-replication-on-a-retrained-checkpoint-2026-11-18).*

There was another surprise in the modern model I had adapted. In raw completion mode the trigger prompts produced zero template hits in 48 attempts. With the same adapter, prompts and sampler, wrapping the prompts in the chat format brought the rate to 27.1 percent. The prompt format I use to test a cutoff now has to match the one I use to ask questions.

These tests measure the recall of a recurring editorial formula. I don’t know whether the little model could tell you a single true thing about Ji Yun’s life.

## Would I still want a perfectly clean model?

Suppose somebody handed me one tomorrow. For a while I thought I’d picked the wrong tool altogether. I could ask it for a plausible history of Ming science in a world without later contact with Europe. I would have no corresponding history to check the answer against.

Then I went back to a much smaller question. What would count as a convincing explanation of the area of a triangle?

In the field measurement chapter of [The Nine Chapters on the Mathematical Art](https://zh.wikisource.org/wiki/Page%3ASibu_Congkan0390-%E5%8A%89%E5%BE%BD-%E4%B9%9D%E7%AB%A0%E7%AE%97%E8%A1%93-3-1.djvu/27), the rule for a triangular field takes half the width and multiplies it by the perpendicular length. The commentary explains the halving by using the surplus to fill the deficiency and make a rectangular field. It also allows you to halve the other dimension.

In [Euclid I.41](https://www.euclids-elements.org/elements/books/bookI/propositions/propI41/), a triangle can exchange its apex for a corner of a parallelogram. The old triangle and the new one stand on the same base between the same parallels, so an earlier proposition guarantees their areas are equal. The diagonal cuts the parallelogram in half.

I can translate both into the same schoolroom formula and lose almost everything I wanted to know. Which moves did the writer expect a reader to accept? Which required an earlier result? What did a reader have to supply? As [Karine Chemla’s work on the Chinese commentaries](https://link.springer.com/chapter/10.1007/978-94-007-2129-6_18) makes clear, there is a history of proof to investigate inside the explanations of algorithms.

Here’s a trap I tried while working out how to grade an answer. Drop a perpendicular from the apex and add the areas of the two right triangles. That worked in all 36 test cases where the foot lay on the base, including its endpoints. Slide the apex far enough sideways and you have to subtract. In all 36 cases with the foot outside, adding the two positive areas gave the wrong answer. A student can write the right formula at the end of a faulty argument. So can a model.

![With D between A and B the two right triangles add. With D beyond B the larger triangle includes an extra piece that must be subtracted.](/figures/triangle-area-check.png)

*Here D is the foot of the perpendicular from C. The colored pieces are my test of a tempting shortcut, not a reconstruction of either historical proof.*

## What would count as rediscovery?

I’d like to give a model a problem whose solution I can check, withhold the solution and its later retellings, and vary the earlier methods it gets to read. Then I’d change the diagram. Does the argument survive? If I rewrite the same materials in a different style, does the method survive too?

The triangle is a way to test the grading. Its solution was already old in 1424. For an actual discovery experiment I’d want something harder. Could a model given early methods for finding areas and an apparently separate set of problems about rates of change discover a connection between them? Could it explain why that connection holds in terms its sources would recognize?

I used to worry about how much of the future I had let into the model. Now I worry about how much of it I would bring to the grading. If I reward an answer for looking like the calculus I learned at school, I’ve quietly put the future back in.

Ji Yun was easy. I could look up his birthday.

How do you date an idea?

---

[Corpus audit, evaluation tables and replication notes](https://github.com/Beltran12138/ming-vintage-llm/blob/master/FINDINGS.md) · [Model card](https://huggingface.co/Beltran12138/ming-vintage-scratch-30m)
