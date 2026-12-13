---
title: Visual Flows
description: Create a flow in Control, test both branches with sample events and check what ran.
sidebar:
  order: 8
---

A flow connects an event or schedule to a list of actions. For example, you can record a note when a library import finishes.

Sign in as an administrator and open **Control → Flows**, below **Jobs**. If you cannot see **Flows**, check your [permissions](/use/users/) and whether your installed build includes the editor.

## Record an import

1. Select **New flow**.
2. Replace **Untitled flow** with **Import log**.
3. Leave **Enabled** off while you test.
4. Select the **Event trigger** block. In **Block settings**, check that **Event** is `import.completed`.
5. Select **Add block → Add activity note**.
6. In **Message**, enter `Imported {{event.payload.itemKey}}`.

The variable inserts the imported item's identifier. To insert a variable without typing it, place the cursor in the message and select the variable in the inspector.

## Test without running actions

1. Select **2160p import** in **Test sample**.
2. Select **Save and test run**. If you already saved the flow, select **Test run**.
3. In **Run trace**, check that **Add activity note** shows **Dry run ok**.
4. Expand **Rendered values**. Look for `Imported movie:sample-2160p`.

A test saves pending edits and records the result in **History**. It does not write the activity note, wait through delays, send requests or run scripts. Pause a live flow before testing changes that you do not want to take effect yet.

To check the fields your server actually sends, choose **Event from the log** and enter an **Event ID** for a completed import. Run the test again.

## Enable or pause the flow

1. Turn on **Enabled**.
2. Select **Save**.
3. After the next [import](/use/acquisition/#search-and-import), open **History** and select the **Live** run.
4. Expand **Output** on the note to find its event ID.

To stop future runs, select **Back to flows** and choose **Pause** for **Import log**. Choose **Enable** to resume it.

## Try both branches

Return to the flow list. Choose **From template → 4K import alert**. Keep this example paused. The **Condition** block checks whether the import quality equals `2160p`.

| Test sample | Path | Expected result in Run trace |
| --- | --- | --- |
| **2160p import** | **Then** | An activity note and a metadata refresh |
| **1080p import** | **Otherwise** | An activity note only |

Run both samples. The other branch shows **Skipped** each time. The built-in samples include quality and title. The library's live `import.completed` event omits both fields. Check **Rendered values** for **Missing values** before you use this template with real imports.

## Edit the diagram

Select a block to change its settings in the inspector. Use **Add block** inside a branch to add an action to that branch only.

Drag a block by its handle to reorder actions or move one between branches. With a keyboard, focus the handle and press **Enter** to choose a destination. Press **Escape** to cancel a drag.

## Troubleshoot a flow

- **No live run appears.** Check that the flow is enabled and all trigger filters match. For a schedule, use an interval such as `every 1h` or a UTC time such as `daily 03:00`.
- **An action failed.** Open **History**, select the run and inspect the failed block in **Run trace**. Use the correlation ID to find related events.
- **An action is unavailable.** Check the server's HTTP allowlist and script settings in **Flows**. The editor cannot change server policy.
- **You cannot add a block.** A flow supports up to 20 blocks, including the trigger. A branch cannot contain another condition.
