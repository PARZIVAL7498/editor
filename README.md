# AI Agent Builder

A modern, full-stack visual agent workflow builder and runtime engine. **AI Agent Builder** allows developers and teams to visually design multi-step AI agent workflows, configure LLM prompts and decision routing rules, connect Model Context Protocol (MCP) tools, execute workflows with real-time streaming feedback, and persist graphs and execution histories across restarts.

---

## 🌟 Key Features

### 🎨 Visual Graph Editor
- **Interactive Drag-and-Drop Canvas**: Powered by Next.js and React Flow, featuring a custom dark mode theme with glassmorphic cards, type-specific visual signatures, and fluid drag-and-drop node authoring.
- **Rich Node Palette**: Drag and drop 4 core node types onto the canvas:
  - **LLM Nodes**: Configure prompt templates, model selection (`gpt-4o-mini`, `gpt-4o`, `claude-3-5-sonnet`), output state keys, temperature, and offline mock responses.
  - **Condition Nodes**: Define state inspection keys, output category keys, and matching rules (`contains`, `equals`) for intelligent workflow branching.
  - **Tool Nodes**: Connect external action tools and Model Context Protocol (MCP) servers.
  - **Human Input Nodes**: Insert human-in-the-loop validation checkpoints.
- **Declarative Conditional Routing**: Connect conditional edges with visual trigger badges (`technical`, `general`, `DEFAULT`).

### ⚡ Dynamic LangGraph Runtime Interpreter
- **Schema Compilation**: Compiles declarative JSON `GraphSpec` documents directly into executable LangGraph `StateGraph` instances at runtime.
- **Dynamic State Generation**: Dynamically constructs native Python `TypedDict` state schema classes on the fly based on generic JSON field declarations (`str`, `int`, `list`, `dict`, `bool`, `Any`).
- **Extensible Node Factory Registry**: Uses a decoupled registry pattern (`NodeType` -> factory callable), making it easy to register new node types without altering core compiler logic.

### 🔌 Model Context Protocol (MCP) Tool Integration
- **`stdio` Process Transport**: Connects to local MCP servers over standard process pipes (`stdin`/`stdout`).
- **Automatic Tool Discovery**: Performs the MCP JSON-RPC protocol handshake (`initialize`, `tools/list`) to discover exposed tools and parameter JSON schemas.
- **Async Invocation & Timeout Guards**: Invokes MCP tools with arguments extracted from graph state, enforcing configurable execution timeout limits.

### 📡 Real-Time SSE Execution & Streaming
- **Server-Sent Events (SSE)**: Streams real-time, node-by-node execution updates from the FastAPI Python backend to the Next.js visual canvas over standard HTTP (`text/event-stream`).
- **Live Canvas Highlighting**: Animates active executing nodes with glowing cyan rings, completed steps with emerald checkmarks, and failing steps with red error rings.
- **Node-Level Error Surfacing**: Catches Python runtime exceptions (template key errors, missing state fields, MCP tool failures) and surfaces targeted error banners attached directly to the specific failing node card on the canvas.

### 💾 Database Persistence & Run History
- **SQLAlchemy & Alembic ORM**: Full database persistence supporting both local SQLite (`./agent_builder.db`) and PostgreSQL.
- **Graph Schema Management**: Save, update, list, and delete workflow graphs with automatic JSON spec serialization.
- **Execution Run History**: Records every graph run with initial inputs, final outputs, status (`completed` or `failed`), step counts, and complete per-node execution timeline logs.

---

## 🛠️ Technology Stack

- **Frontend**: Next.js 15 (App Router), React Flow (`@xyflow/react`), TypeScript, Tailwind CSS, Lucide Icons.
- **Backend API**: FastAPI, Uvicorn, Server-Sent Events (`StreamingResponse`).
- **AI & Workflow Engine**: LangGraph, LangChain OpenAI (`langchain-openai`), Pydantic v2.
- **Tool Protocol**: MCP Python SDK (`mcp`).
- **Database & Persistence**: SQLAlchemy ORM, Alembic Migrations, SQLite / PostgreSQL.

---

## 🚀 Quick Start Guide

### Prerequisites
- **Python 3.10+** installed
- **Node.js 18+** and **npm** installed

---

### 1. Backend Setup (FastAPI & LangGraph Engine)

1. Clone or navigate to the project root directory:
   ```bash
   cd "d:\AI Agent Builder"
   ```

2. Install Python dependencies (if not already installed):
   ```bash
   pip install fastapi uvicorn langgraph langchain-openai pydantic mcp sqlalchemy alembic
   ```

3. Set your OpenAI API key (optional for live LLM calls, mock fallback available):
   ```bash
   # On Windows PowerShell
   $env:OPENAI_API_KEY="your-openai-api-key"
   ```

4. Start the FastAPI backend server:
   ```bash
   python api.py
   ```
   *The backend API will run at `http://127.0.0.1:8000`.*

---

### 2. Frontend Setup (Next.js Visual Editor)

1. Open a new terminal window and navigate into the `editor` folder:
   ```bash
   cd "d:\AI Agent Builder\editor"
   ```

2. Install Node.js dependencies:
   ```bash
   npm install
   ```

3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
   *The visual editor will open at `http://localhost:3000`.*

---

## 📖 How to Use the Visual Editor

1. **Construct a Graph**:
   - Drag node types (`llm`, `condition`, `tool`, `human_input`) from the left **Node Palette** onto the canvas.
   - Click a node card to open the **Node Config Drawer** on the right. Edit prompt templates, output state keys, or condition matching rules.
   - Drag connections between node handles. Connecting from a `condition` node opens the **Condition Edge Modal** to specify state trigger values (`technical`, `general`, `DEFAULT`).

2. **Run Workflows Live**:
   - Click **Run Workflow** in the top toolbar.
   - Enter your initial JSON state payload (e.g. `{"user_input": "My password is not working"}`).
   - Click **Start Real-Time Execution**. Watch the canvas animate node execution progress in real time with streamed step logs.

3. **Save and Load Graphs**:
   - Click **Save Graph** to persist your workflow schema into the database.
   - Click **Workflows** to view, load, or delete saved graphs from your database library.

4. **Inspect Run History**:
   - Click **History** in the toolbar to inspect past execution runs for the active graph, complete with per-step state update timelines and error trace inspection.

---

## 📂 Project Structure

```
d:\AI Agent Builder\
├── api.py                  # FastAPI server (CRUD, execution endpoints, SSE streaming)
├── interpreter.py          # LangGraph runtime interpreter & node factory registry
├── schema.py               # Pydantic v2 GraphSpec schema definitions
├── mcp_client.py           # MCP stdio client connection layer & tool discovery
├── database.py             # SQLAlchemy engine & session dependency
├── models.py               # ORM models for Graph and Run entities
├── alembic/                # Database migration version scripts
├── test_graph.json         # Reference workflow JSON specification
├── main.py                 # Standalone backend CLI interpreter runner
└── editor/                 # Next.js App Router visual frontend
    ├── app/
    │   ├── page.tsx        # Main visual editor container & state sync
    │   └── globals.css     # Tailwind styling & dark mode setup
    ├── components/
    │   ├── Canvas.tsx      # React Flow interactive canvas wrapper
    │   ├── CustomNode.tsx  # Dynamic node renderer with execution status rings
    │   ├── Sidebar.tsx     # Draggable node palette
    │   ├── ConfigPanel.tsx # Node configuration side drawer
    │   ├── Header.tsx      # Navigation toolbar & action controls
    │   ├── ExecutionDrawer.tsx # Real-time execution stream & step logs
    │   ├── SaveGraphModal.tsx  # Save/Update graph modal
    │   ├── SavedGraphsDrawer.tsx # Load saved graph drawer
    │   └── RunHistoryDrawer.tsx # Past run execution timeline inspector
    ├── types/
    │   └── schema.ts       # TypeScript interfaces matching GraphSpec
    └── utils/
        ├── serializer.ts   # React Flow canvas <-> GraphSpec JSON converter
        └── defaults.ts     # Default node configuration parameters
```

---

## 📡 API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/health` | API health check status |
| `POST` | `/graphs` | Create and save a new workflow graph |
| `GET` | `/graphs` | List summary of all saved graphs |
| `GET` | `/graphs/{id}` | Load full `GraphSpec` for a saved graph |
| `PUT` | `/graphs/{id}` | Update an existing saved graph |
| `DELETE` | `/graphs/{id}` | Delete a saved graph record |
| `POST` | `/graphs/run` | Synchronously compile and execute a graph |
| `POST` | `/graphs/stream` | Stream real-time node-by-node execution updates via SSE (`text/event-stream`) |
| `GET` | `/graphs/{id}/runs` | List past execution runs for a specific graph |
| `GET` | `/runs/{id}` | Retrieve detailed step logs for a specific run |
