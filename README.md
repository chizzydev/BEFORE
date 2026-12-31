# BEFORE.

**BEFORE is an interactive archive of four projects I built in 2026. Each chapter puts one decision back in your hands.**

**[Run live on Railway](https://before-production-8282d6f2.up.railway.app/)**

[Try the four decisions](#try-the-four-decisions) · [Follow the numbers](#how-one-extra-kit-brings-in-18-buyers) · [Explore the code](#how-it-works) · [Run locally](#run-locally) · [Run live](https://before-production-8282d6f2.up.railway.app/)

One click brings **18 buyers** into a group order. Another approves a substitute teacher and leaves the number of covered classes **exactly where it was**.

<table>
<tr>
<td width="50%"><img src="public/keys0.webp" alt="Eighteen white buyer keys beside a green +1 key"></td>
<td width="50%"><img src="public/class0.webp" alt="Three classroom desks labelled P2, P3 and P5. Only the first two have chairs."></td>
</tr>
<tr>
<td><strong>BeforeStock</strong><br>One more kit takes the order from 232 buyers to 250.</td>
<td><strong>BeforeBell</strong><br>Approval leaves two of three classes covered. Who’s teaching period five?</td>
</tr>
</table>

## Try the four decisions

Start with the keyboard. Use **Next** to move through the archive, or pick any project from the chapter menu. **Reset** takes just the current chapter back to its starting point.

| Chapter | What to try | What to watch |
| --- | --- | --- |
| [BeforeStock](https://github.com/chizzydev/BeforeStock) | Press the green **+1** key. | Each white key represents a buyer who is $6 short. All 18 light up when the price drops. |
| [BeforeBell](https://github.com/chizzydev/BeforeBell) | Choose **Approve substitute**. Pause before pressing **Confirm assignment**. | The approval stamp appears. The third chair only arrives when a teacher is assigned. |
| [PatientFence](https://github.com/chizzydev/PatientFence) | Move **Test start** from **Earlier** to **In the gap** to **Later**. | Maya keeps her result even with Jordan’s name on screen. During the switch, the device refuses new tests. Afterward, Jordan can start one. |
| [ROUNDTRIP](https://github.com/chizzydev/ROUNDTRIP) | Select **Skip round 10** and **Round 20 · 1 squat** in either order. | Two edits reconstruct 57 sets and 112 reps. The log keeps separate totals for cleans, presses and squats. |

Open **Inside the build** in any chapter for the original example and the exact GitHub revision behind it. **Field notes** is where I explain why I kept these four moments.

## How one extra kit brings in 18 buyers

Three keyboard shops need 250 orders. They have 232. Another 18 people want the base kit and matching accent keys, but their limit is $181. The set costs $187.

The tricky part is counting those 18 people **before** the discount exists. Would their orders be enough to trigger it?

- 125 buyers already want both kits.
- 18 more would buy both at the lower price.
- The shops can take six spare accent kits for their shelves.

That makes **149**. The supplier’s discount starts at **150**.

| | Original plan | Loop Supply takes one more kit |
| --- | ---: | ---: |
| Possible accent kits, including the waiting buyers | 149 | 150 |
| Price per accent kit | $52 | $46 |
| Base kit plus accents | $187 | $181 |
| Buyers within budget | 232 | 250 |

The spare kit stays on a shop shelf. The price change is what brings the buyers in.

The [original planner](https://github.com/chizzydev/BeforeStock/blob/56f342ff1fa33da4c8cbd9bd1dd3bba35dd700b3/src/domain.ts) also checks each shop’s budget. The revised order fits all three and comes to **$40,650** for 250 base kits and 150 accent kits.

## Why I called it BEFORE

Looking back through my code, I kept coming back to the empty chair. A school administrator had said yes. It would have been easy to show three covered classes at that point. But if the bell rang right then, who would walk into the room?

That’s the question I’m taking into 2027.

> Before a number changes on screen, what changed for the person behind it?

## How it works

[model.js](public/model.js) holds four small functions. Each takes a decision and returns the values you see. [edition.js](public/edition.js) connects those values to the controls, illustrations and source notes.

The keyboard, desks, monitor and kettlebells are original Blender renders. The browser switches between paired images for the keys and chairs, draws the moving trace in SVG and updates the twenty workout markers individually.

The archive uses fixed examples and fictional records. The patient timeline uses illustrative timing. Nothing places an order, assigns a teacher, writes a patient record or saves a workout. Changes stay in the current tab until you reload.

### Check the results

The stock example was checked against the original planner with and without the extra kit. All four combinations of workout edits were checked against [ROUNDTRIP’s calculation](https://github.com/chizzydev/ROUNDTRIP/blob/e721869c5554ff925b8e06a207157bf0d3006327/core.ts).

You can check the workout by hand. Twenty rounds of two cleans, one press and three squats give 120 reps. Skip six reps in round ten and drop two squats from the last round. That leaves **38 cleans + 19 presses + 55 squats = 112 reps**. With two 16 kg kettlebells, that’s **3,584 kg**.

## Run locally

Open [public/index.html](public/index.html) in a modern browser after downloading the repository. All fonts, artwork and interactions are bundled. No installation, API keys or database are required.

To serve the archive locally from the repository root with Python installed, run

```sh
python -m http.server 8000 --directory public
```

Open [localhost:8000](http://localhost:8000/). To share a particular chapter, append `#beforestock`, `#beforebell`, `#patientfence` or `#roundtrip` to the site URL.
