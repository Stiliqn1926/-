import React, { useMemo, useState } from "react";

function CounterDemo() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const parsedStep = Number.isFinite(step) ? step : 1;

  return (
    <section className="card">
      <h2>1) Counter (число)</h2>

      <div className="row">
        <label className="label">
          Step:
          <input
            className="input"
            type="number"
            value={step}
            min={1}
            onChange={(e) => setStep(Number(e.target.value))}
          />
        </label>
      </div>

      <p className="big">{count}</p>

      <div className="row wrap">
        <button className="btn" onClick={() => setCount((c) => c + parsedStep)}>
          +{parsedStep}
        </button>
        <button className="btn" onClick={() => setCount((c) => c - parsedStep)}>
          -{parsedStep}
        </button>
        <button className="btn secondary" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>

      <hr className="sep" />

      <h3>Functional update (важно!)</h3>
      <p className="muted">
        Ако новата стойност зависи от предишната, ползвай функция:{" "}
        <code>setCount(c =&gt; c + 1)</code>
      </p>

      <div className="row wrap">
        <button
          className="btn"
          onClick={() => {
            setCount((c) => c + 1);
            setCount((c) => c + 1);
          }}
        >
          +2 (safe)
        </button>
        <button
          className="btn danger"
          onClick={() => {
            setCount(count + 1);
            setCount(count + 1);
          }}
          title="Това често дава +1, защото ползва стар count"
        >
          +2 (risky)
        </button>
      </div>
    </section>
  );
}

function FormDemo() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function validate(nextForm) {
    const nextErrors = { name: "", email: "", message: "" };

    if (!nextForm.name.trim()) nextErrors.name = "Моля, въведи име.";
    if (!nextForm.email.trim()) nextErrors.email = "Моля, въведи имейл.";
    if (nextForm.email && !/^\S+@\S+\.\S+$/.test(nextForm.email)) {
      nextErrors.email = "Невалиден имейл формат.";
    }
    if (nextForm.message.trim().length < 10) {
      nextErrors.message = "Съобщението трябва да е поне 10 символа.";
    }

    return nextErrors;
  }

  function hasErrors(e) {
    return Boolean(e.name || e.email || e.message);
  }

  function onChange(field) {
    return (e) => {
      const value = e.target.value;

      setSubmitted(false);

      setForm((prev) => {
        const next = { ...prev, [field]: value };
        setErrors(validate(next));
        return next;
      });
    };
  }

  function onSubmit(e) {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (!hasErrors(nextErrors)) {
      setSubmitted(true);
      setForm({ name: "", email: "", message: "" });
    }
  }

  return (
    <section className="card">
      <h2>2) Form (обект)</h2>
      <p className="muted">
        Тук state е обект. Ъпдейтваме го иммутабъл с{" "}
        <code>{`{ ...prev, field: value }`}</code>
      </p>

      <form onSubmit={onSubmit} className="form">
        <label className="label">
          Име
          <input className="input" value={form.name} onChange={onChange("name")} />
          {errors.name ? <span className="error">{errors.name}</span> : null}
        </label>

        <label className="label">
          Имейл
          <input
            className="input"
            value={form.email}
            onChange={onChange("email")}
            inputMode="email"
          />
          {errors.email ? <span className="error">{errors.email}</span> : null}
        </label>

        <label className="label">
          Съобщение
          <textarea
            className="input textarea"
            value={form.message}
            onChange={onChange("message")}
            rows={4}
          />
          {errors.message ? <span className="error">{errors.message}</span> : null}
        </label>

        <div className="row wrap">
          <button className="btn" type="submit">
            Изпрати
          </button>
          <button
            className="btn secondary"
            type="button"
            onClick={() => {
              setForm({ name: "", email: "", message: "" });
              setErrors({ name: "", email: "", message: "" });
              setSubmitted(false);
            }}
          >
            Изчисти
          </button>
        </div>

        {submitted ? <p className="success">✅ Успешно изпратено!</p> : null}
      </form>
    </section>
  );
}

function TodosDemo() {
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all"); // all | active | done
  const [todos, setTodos] = useState(() => [
    { id: crypto.randomUUID(), title: "Научи useState", done: true },
    { id: crypto.randomUUID(), title: "Направи todo demo", done: false },
  ]);

  const filtered = useMemo(() => {
    if (filter === "active") return todos.filter((t) => !t.done);
    if (filter === "done") return todos.filter((t) => t.done);
    return todos;
  }, [filter, todos]);

  function addTodo() {
    const title = text.trim();
    if (!title) return;

    setTodos((prev) => [{ id: crypto.randomUUID(), title, done: false }, ...prev]);
    setText("");
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <section className="card">
      <h2>3) Todos (масив)</h2>
      <p className="muted">
        Тук state е масив. Не мутейш директно, а правиш нов масив с{" "}
        <code>map / filter / spread</code>.
      </p>

      <div className="row wrap">
        <input
          className="input"
          placeholder="Нова задача..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => (e.key === "Enter" ? addTodo() : null)}
        />
        <button className="btn" onClick={addTodo}>
          Добави
        </button>
      </div>

      <div className="row wrap">
        <button
          className={`chip ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          Всички
        </button>
        <button
          className={`chip ${filter === "active" ? "active" : ""}`}
          onClick={() => setFilter("active")}
        >
          Активни
        </button>
        <button
          className={`chip ${filter === "done" ? "active" : ""}`}
          onClick={() => setFilter("done")}
        >
          Готови
        </button>
      </div>

      <ul className="list">
        {filtered.map((t) => (
          <li key={t.id} className="listItem">
            <label className="todo">
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggleTodo(t.id)}
              />
              <span className={t.done ? "done" : ""}>{t.title}</span>
            </label>
            <button className="iconBtn" onClick={() => deleteTodo(t.id)} aria-label="Delete">
              ✕
            </button>
          </li>
        ))}
      </ul>

      <div className="row between">
        <span className="muted">
          Общо: <b>{todos.length}</b> • Готови: <b>{todos.filter((t) => t.done).length}</b>
        </span>
        <button className="btn secondary" onClick={() => setTodos([])}>
          Изчисти всички
        </button>
      </div>
    </section>
  );
}

function LazyInitDemo() {
  function heavyInit() {
    const start = performance.now();
    let x = 0;
    for (let i = 0; i < 2_000_000; i += 1) x += i % 7;
    const ms = Math.round(performance.now() - start);
    return { value: crypto.randomUUID(), ms, checksum: x };
  }

  const [seed, setSeed] = useState(() => heavyInit());
  const [rerenders, setRerenders] = useState(0);

  return (
    <section className="card">
      <h2>4) Lazy initialization</h2>
      <p className="muted">
        Ако initialState е тежък, подай функция: <code>useState(() =&gt; heavyInit())</code>.
      </p>

      <div className="grid2">
        <div className="box">
          <div className="k">Seed</div>
          <div className="v">{seed.value}</div>
          <div className="muted">init time: {seed.ms}ms • checksum: {seed.checksum}</div>
        </div>

        <div className="box">
          <div className="k">Re-render counter</div>
          <div className="v">{rerenders}</div>
          <div className="row wrap">
            <button className="btn" onClick={() => setRerenders((n) => n + 1)}>
              Re-render
            </button>
            <button className="btn secondary" onClick={() => setSeed(heavyInit())}>
              New seed
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const demos = [
    { id: "counter", label: "Counter", node: <CounterDemo /> },
    { id: "form", label: "Form", node: <FormDemo /> },
    { id: "todos", label: "Todos", node: <TodosDemo /> },
    { id: "lazy", label: "Lazy init", node: <LazyInitDemo /> },
  ];

  const [activeDemo, setActiveDemo] = useState(demos[0].id);
  const active = demos.find((d) => d.id === activeDemo) ?? demos[0];

  return (
    <main className="app">
      <header className="header">
        <div>
          <h1>useState Demo</h1>
          <p className="muted">
            <code>const [state, setState] = useState(initialState)</code>
          </p>
        </div>

        <nav className="tabs">
          {demos.map((d) => (
            <button
              key={d.id}
              className={`tab ${activeDemo === d.id ? "active" : ""}`}
              onClick={() => setActiveDemo(d.id)}
            >
              {d.label}
            </button>
          ))}
        </nav>
      </header>

      {active.node}

      <footer className="footer muted">
        React Hook: <b>useState</b> ➜ променяш state само чрез <b>setState</b> и React re-render-ва.
      </footer>
    </main>
  );
}
