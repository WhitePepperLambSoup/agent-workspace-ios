[简体中文](PRIVACY.md) | English

# Agent Workspace Privacy Policy

This policy covers Agent Workspace ("the app") on iPhone, iPad and Apple Watch.

Effective date: December 20, 2026

## Summary

- The developer collects no data from you. The app has no accounts, contains no analytics, advertising or crash-reporting components, and the developer runs no server that receives data.
- Conversations, files, memories and settings are kept on your device. With iCloud sync on, the text of conversations is also kept in your own iCloud.
- When you use a cloud AI model, the conversation is sent to the AI service you chose. Before the first time, the app says what is sent and to whom, and sends it only if you agree.
- When you use a model on the device, the conversation is not sent to any AI service.

## What is kept on the device

| What | Where |
| --- | --- |
| Conversations, memories, knowledge base, schedules, settings | The app's data folder |
| Workspace files and attachments | The app's data folder, or a folder you chose in the Files app |
| API keys and the key that signs shared items | The system Keychain, on this device only |
| Downloaded models, Python packages and skills | The app's data folder |
| Conversation titles for system search | The system's search index on this device; removed while the app lock is on |

The developer cannot read any of it.

**iCloud sync (off unless you turn it on).** Turned on in Backup and restore, the text messages, titles and archive marks of conversations are kept in the app's private folder in your iCloud Drive, and an iPhone and an iPad signed in to the same Apple Account with sync on show the same conversations. Tool steps, pictures, workspace files, API keys and settings are not synced, and answers from the on-device model are not uploaded. Apple keeps these files under the iCloud terms; the developer cannot read them. Turning sync off stops it; a conversation deleted on one device is deleted on the others too. When the iCloud account changes, sync stops until you turn it on again.

If you use iCloud Backup or back the device up to a computer, conversations, settings and the workspace are part of that backup, kept by Apple or on your computer. Downloaded models and caches are left out of backups.

## What leaves the device

Content leaves the device only in the cases below. Each recipient handles what it receives under its own privacy policy.

| When | Sent to | What is sent |
| --- | --- | --- |
| You use a cloud AI model | The AI service you set up and agreed to, such as DeepSeek, OpenAI, Anthropic, Google Gemini or another service whose address you entered | Your messages and attachments; files, knowledge base excerpts, web pages and tool results the AI reads for the task; calendar, reminders, contacts, location, Health data and similar details you let the AI look at; earlier messages of the same conversation; what the AI has remembered (can be turned off under Memory); your API key, to sign in to that service |
| The AI searches the web | DuckDuckGo or Bing; for papers, Crossref, OpenAlex, Semantic Scholar, arXiv and PubMed | The search terms |
| You or the AI open a web page or download a file | That website | What visiting a page requires, and anything entered on the page |
| Python code that needs the network runs | The sites you approved before the run | The requests the code makes |
| You download a model | Hugging Face or ModelScope | The download request |
| Code uses a Python package that is not built in | jsDelivr, PyPI or its Tsinghua mirror | The download request, with the package's name |
| You open the Skills page, or install or update a skill | GitHub | The download request |
| The app checks for a new version (can be turned off) | Apple, or GitHub when the app was not installed from the App Store | The query; for Apple, the app's identifier and your region |
| Voice input in a language the device cannot recognize itself | Apple's speech recognition service | That speech |
| The AI looks at your location and turns coordinates into a place name | Apple's geocoding service | The coordinates |
| You exchange items with your own paired computer | Your computer, over your network | The files, text and tasks you send |
| You use an MCP server or another extension you added | The service you added | What the AI passes to that service |
| You export the diagnostic logs | The recipient you choose | The logs. Keys and tokens are masked, but fragments of your tasks may remain: check them before sending |

As with any network service, a recipient can see your IP address.

Transcribing recordings, recognizing text in pictures and scans, offline translation and searching the knowledge base happen on the device and are not uploaded. Voice input is also recognized on the device in the languages it supports.

Apart from the table above, the app gives no data to any third party, sells no data, and uses no data for advertising or for tracking across apps.

## AI services and consent

You choose the cloud AI service and use it with your own account and key. The app asks for consent separately for each service before anything is first sent to it; if you decline, nothing is sent. A model running on your own computer on the local network is not asked about.

Before you agree, read the service's privacy policy, including how long it keeps content and whether it trains models on it. If it does not protect your data to the same degree as this policy, do not use it; you can use a model on the device instead.

**Withdrawing consent**: Menu → About and updates → Privacy → Withdraw. After that, the app asks again before sending anything. Withdrawing does not affect what was already sent; to have that deleted, contact the AI service.

## System permissions

Camera, microphone, speech recognition, calendars, reminders, contacts, location, Health, alarms, Face ID, notifications and local network are requested only when you first use a feature that needs them. If you decline, everything else still works. You can change them at any time in the system Settings.

Location is read only while you use the app and the AI needs it, never tracked in the background. Face ID is checked by the system; the app receives no face data.

## Health data

This is off by default. You choose whether only models on the iPhone may read it, or also the AI service you use. Once you agree, the AI can, when you ask about them, read these records from the Health app: workouts, steps and distances, active energy, exercise minutes, flights climbed, activity rings, heart rate, resting heart rate, heart rate variability, VO2 max and sleep, including what your Apple Watch recorded. You choose which kinds on the system's permission page.

- The app only reads. It never writes or changes anything in Health.
- What is read is used only to answer you, including your questions about exercise, sleep and health.
- With On-Device Models Only, the records read do not leave this iPhone, also not when the same conversation goes on with a cloud model. Answers an on-device model has already written are part of the conversation and are sent with it.
- With Allow AI Services Too, the records read are sent to the AI service you use, as part of the conversation.
- Health data is not used for advertising, marketing or data mining and is not sold. Apart from the AI service you chose and services you added yourself, such as an MCP server, it is given to no one.
- What was read stays in the conversation; deleting the conversation deletes it.

**Changing it or turning it off**: Menu → Device & tools → Health data. You can also change it in the system Settings under Privacy & Security → Health.

## How long content is kept, and deleting it

Content stays on the device until you delete it:

- delete a conversation in the conversation list;
- delete items in Memory, Knowledge base and Workspace files;
- clear the browsing data under Device & tools → Built-in browser;
- deleting the app deletes everything in the app's data folder. Folders you keep elsewhere in the Files app are not deleted. Keys in the system Keychain may remain; you can delete them in the app first.

The developer holds none of your data, so there is nothing for the developer to delete.

## Children

The app is not directed at children under 13, and the developer does not knowingly collect information from children.

## Changes

Changes to this policy are published on this page with a new effective date. Earlier versions are in this repository's commit history.

## Contact

For questions about this policy, open an issue on [GitHub Issues](https://github.com/WhitePepperLambSoup/agent-workspace-ios/issues). Issues are public: do not include personal information, keys or conversation content.
