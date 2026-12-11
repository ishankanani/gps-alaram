# StopWake: 5 user test use cases

Study for the prototype (Figma file: https://www.figma.com/design/JGCrZwqOZfiGPSFu2nQZQ8).
Plan from the semester plan: user tests with 3–5 people after the 18.12 prototype review.

## Setup

- **Participants:** 3–5 people who ride public transport at least twice a week. Mix ages and phone habits. Not people from the team.
- **Device:** the Figma prototype on a phone (Figma app, Present mode), or a laptop at 390 px width.
- **Session length:** about 20 minutes per person.
- **Method:** think-aloud. Give the task, stay quiet while they work, note where they hesitate, and ask only after the task is finished or abandoned.
- **Consent:** tell them what is recorded and that they can stop at any time. Do not record names in the notes; use P1–P5.
- **Scoring per task:** completed without help (✔), completed with a hint (◐), not completed (✘). Also record time and number of wrong taps.

---

## UC1: Set an alarm for a stop (core flow)

**Goal:** a new user sets a wake-up alarm for München Hbf.
**Prototype start:** "Core flow: set alarm → arrived".

**Task (read aloud):** "You are going to Munich Hbf. Set an alarm so you wake up two minutes before you arrive."

**Expected path:** Map → tap München Hbf (or a favourite chip) → Stop sheet → keep "Time" and "2 min" → Start alarm.

**Success criteria**
- Reaches the Trip screen in 3 taps or fewer.
- Chooses Time or Distance without hesitation.
- Understands what "Rings about 2 min before you arrive" means.

**Metrics:** time to Start alarm, wrong taps, quote of what they think the alarm will do.

**Questions after:** "What did you expect 'Start alarm' to do?" "What is the difference between Time and Distance?"

---

## UC2: Follow the trip and end it safely

**Goal:** the user checks how far they are from the stop and ends the trip correctly.
**Prototype start:** "Core flow" (continue from UC1 or start on the Trip screen).

**Task:** "You are on the train. Check how long until you arrive. Then stop the alarm, because you have changed your plans."

**Expected path:** read "Arrives 6 min" and "Distance 1.3 km" → tap "End trip" → on the confirmation, read "The alarm won't ring" → choose "End trip" (or "Keep going" if they change their mind).

**Success criteria**
- Finds arrival time and distance without help.
- Reads the confirmation and understands that ending the trip stops the alarm.
- Does not end the trip by mistake (a wrong tap on "End trip" in the dialog is a fail).

**Metrics:** time to find arrival information, errors on the dialog, confidence rating 1–5 after the task.

**Questions after:** "What would make you trust that the alarm will ring?" "Was the confirmation clear?"

---

## UC3: Respond to the alarm half-asleep

**Goal:** the user dismisses or snoozes the alarm quickly, and the app records how it went.
**Prototype start:** "Core flow" → the Alarm screen (use the 4-second timer, or start from the Alarm screen in the second row).

**Task:** "Imagine the alarm just rang and you are half-asleep. Stop it so you do not miss your stop, then tell me if the wake-up was on time."

**Expected path:** Alarm screen → "I'm awake" (not "Snooze 1 min") → Arrived → "Right time" in the feedback question → "Done".

**Success criteria**
- Chooses "I'm awake" without reading both buttons twice.
- Does not confuse "Snooze 1 min" with stopping the alarm.
- Answers the feedback question and reaches "Done".

**Metrics:** time to tap, wrong taps, whether they read the labels.

**Questions after:** "Would you be able to tap this buttons with your eyes half closed?" "Is the orange button clear enough?" "Would you want the alarm to vibrate only?"

---

## UC4: First-time setup and permissions

**Goal:** a new user goes through the welcome screens and understands why StopWake asks for permissions.
**Prototype start:** "Full app tour (first launch)".

**Task:** "You have just installed StopWake. Get it ready so the alarm can work. You may skip anything you do not want to allow."

**Expected path:** Welcome 1 → Continue → Welcome 2 → "Set up StopWake" → Permissions → "Allow access" (or "Not now") → Get ready checklist → Continue.

**Success criteria**
- Completes the setup in under 90 seconds.
- Can say why location is needed ("to know how far you are from your stop, only while a trip runs").
- Understands what "Not now" means (the alarm may not work fully).

**Metrics:** time to finish setup, drop-off screen, the explanation in their own words.

**Questions after:** "Did you feel safe giving location access? Why / why not?" "Is anything missing from the permission explanation?"

---

## UC5: Change the alarm style and units in Settings

**Goal:** the user finds a setting and changes how they are woken (Vibrate only) and the distance units.
**Prototype start:** "Account & settings" (Account screen).

**Task:** "You are in a train carriage and you do not want the alarm to make a sound. Change it so the phone only vibrates. Then change the distances to miles."

**Expected path:** Account → Settings → Alarm defaults → How to wake you → "Vibrate only" → back → Settings → Distance units → "mi".

**Success criteria**
- Finds "Alarm defaults" without help within 30 seconds.
- Selects "Vibrate only" and understands the difference from "Sound + vibration".
- Changes the distance units.

**Metrics:** time to find each setting, number of screens opened before the right one, errors.

**Questions after:** "Where did you expect the alarm sound setting to be?" "Is 'Vibrate only' clear enough?"

---

## After the tests

For each use case, write up:
1. The success rate (e.g., 4 of 5 completed without help).
2. The top 2 problems, with a screenshot of the screen where they happened.
3. One change to make in Figma before the final presentation (22.01).

Summarise the 5 use cases in the test report, which goes into the logbook and the reflection.
