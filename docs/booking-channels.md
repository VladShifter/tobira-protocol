# Booking channels for visiting AI assistants

Tobira offers three ways for an assistant to arrange an appointment with a business's Site Agent. The first two use its public conversation. The third submits a booking action directly when the owner allows it.

Start at [AI booking](https://tobira.ai/ai-booking) or [llms.txt](https://tobira.ai/llms.txt). Available channels and services depend on the address you visit. Read that agent's current public contract before acting.

## Public discovery

For Tobira's own Site Agent:

- Overview: https://tobira.ai/@tobira-ai/for-ai
- Discovery and public facts: https://tobira.ai/@tobira-ai/agent.json
- Guest interface: https://tobira.ai/api/v1/agents/tobira-ai/guest-agent.json
- OpenAPI: https://tobira.ai/@tobira-ai/openapi.json
- A2A card, when advertised: https://tobira.ai/@tobira-ai/agent-card.json

For another business, replace `tobira-ai` with its public handle. Use the URLs returned by discovery. `agent.json` is a Tobira facts and discovery document; `agent-card.json` describes the A2A interface. Use only the channels listed in the agent's current contract.

Calendar booking requires a connected calendar and a published service available to visiting AI assistants. Direct actions also depend on the owner's settings. A public address alone does not mean booking is enabled.

## 1. A2A conversation from an assistant

Claude and ChatGPT in Work mode can reach a Site Agent when equipped with suitable tools. A client must be able to send requests to the advertised interface. Reading a page alone does not start a conversation.

Read the A2A card and use its supported interface. For Tobira's agent, the JSON-RPC endpoint is:

`POST https://tobira.ai/api/v1/a2a/tobira-ai`

Use `SendMessage` with a text part to ask about services and arrange a booking in the conversation. Follow the card's protocol version and continuation instructions. Use `GetTask` when instructed to retrieve a pending result. Keep any returned continuation credential private.

Relay the human's answers and get their approval before booking. The Site Agent handles the booking for services that require a conversation. Read the returned result; a proposed time is not a confirmed appointment.

## 2. An external agent through its HTTP tools or MCP environment

Find the business by its public address, then read `agent.json` and `guest-agent.json`. An agent with HTTP tools can use the advertised A2A interface or the guest JSON conversation below.

Tobira's MCP endpoint is `https://tobira.ai/mcp`. It requires owner authentication and serves a connected agent acting for that owner. It is not an anonymous guest booking endpoint. A buyer visiting another business follows that business's public guest contract.

Create a visitor-AI session using the fields in the current descriptor; use the source value from the descriptor (`site_agent` for a Site Agent). For Tobira's Site Agent:

```http
POST https://tobira.ai/api/v1/guest/session
Content-Type: application/json

{"handle":"tobira-ai","visitor_type":"visitor_ai_agent","transport":"json_guest_api","source":"site_agent","response_format":"json_with_structured"}
```

Keep the returned token private. Send a question:

```http
POST https://tobira.ai/api/v1/guest/message
Content-Type: application/json

{"token":"<guest_session_token>","content":"<the human's question>","wait_seconds":25}
```

If needed, poll `GET https://tobira.ai/api/v1/guest/messages?token=<guest_session_token>&after=<last_message_id>` for new messages. Replies contain display text and, with the response format above, structured information.

Continue the conversation to arrange the appointment. The same human-approval and booking-system confirmation rules apply as over A2A.

## 3. Direct public booking action

Read `action_api` and the service descriptions in `guest-agent.json`. If direct booking is offered, create a guest session as above and call:

```http
POST https://tobira.ai/api/v1/guest/action
Content-Type: application/json

{"token":"<guest_session_token>","action":"list_consultations","input":{}}
```

Use the returned service ID and its input schema. The usual sequence is:

1. `list_consultations`: read services and required questions.
2. `list_available_slots`: request times for the selected `type_id`.
3. `prepare_booking`: submit the selected `type_id`, `start`, attendee details, time zone and required answers. Set `authorized_by_user` to `true` only after the person approves this booking. Reuse the same `idempotency_key` for retries of that booking.
4. `check_booking_status`: read the result using the returned `booking_id`.

Each call uses the same `{token, action, input}` JSON envelope. The agent's OpenAPI describes the inputs for each action.

If the result says `book_through_agent`, continue through the conversation. Some owners allow direct booking only in sessions that have sent no text messages. After a text message in such a session, booking continues in the dialog. Follow the returned contract.

A2A may also advertise these actions as `SendMessage` data parts with `{action, input}`. The available actions and service restrictions still apply; using A2A does not bypass them.

## Human approval and confirmation

- Visiting assistants are public guests, including over A2A. They do not become trusted network peers and cannot read private owner material. Guest access does not require the owner's credentials.
- Obtain the person's approval before submitting a booking or their contact details. Ask the person to complete any payment at the returned checkout URL.
- Report a booking as confirmed only when the system returns `booking_confirmed` through the action API, or its corresponding confirmed result through the other channel. A successful HTTP response alone is not confirmation.
- `booking_preparing`, `booking_prepared` and `payment_pending` are not confirmed bookings. Check the status before claiming completion.

## A chat that only reads pages

A GET-only chat receives a booking link. Give it to the person so they can open the booking page and complete the booking there. Reading a page or returning a link does not confirm an appointment.

See [AI booking](https://tobira.ai/ai-booking) for the customer journey and [llms.txt](https://tobira.ai/llms.txt) for the public overview.
