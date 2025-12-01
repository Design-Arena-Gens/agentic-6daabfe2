"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";

const initialEntries = [
  {
    id: "row-1",
    plateNumber: "30A-778QA",
    yukBilan: 56000,
    yuksiz: 21000,
    sofVazin: 35000,
    date: "2024-06-10",
    price: 30000,
    checkNumber: "CHK-4219",
  },
  {
    id: "row-2",
    plateNumber: "70B-992LK",
    yukBilan: 47450,
    yuksiz: 18900,
    sofVazin: 28550,
    date: "2024-06-11",
    price: 40000,
    checkNumber: "CHK-4220",
  },
];

const formatNumber = (value) =>
  Number.isFinite(value) ? value.toLocaleString("en-US") : value;

export default function Home() {
  const [entries, setEntries] = useState(initialEntries);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    plateNumber: "",
    yukBilan: "",
    yuksiz: "",
    sofVazin: "",
    date: new Date().toISOString().slice(0, 10),
    price: "30000",
    checkNumber: "",
  });
  const [editingDraft, setEditingDraft] = useState(null);

  const searchValue = searchTerm.trim().toLowerCase();
  const filteredEntries = useMemo(() => {
    if (!searchValue) {
      return entries;
    }

    return entries.filter((entry) =>
      Object.values(entry)
        .join(" ")
        .toLowerCase()
        .includes(searchValue)
    );
  }, [entries, searchValue]);

  const updateFormField = (field, rawValue) => {
    setFormData((prev) => {
      const next = { ...prev, [field]: rawValue };
      if (field === "yukBilan" || field === "yuksiz") {
        const yukBilan = parseFloat(
          field === "yukBilan" ? rawValue : next.yukBilan
        );
        const yuksiz = parseFloat(field === "yuksiz" ? rawValue : next.yuksiz);
        if (!Number.isNaN(yukBilan) && !Number.isNaN(yuksiz)) {
          const diff = Math.max(yukBilan - yuksiz, 0);
          next.sofVazin = diff.toFixed(2);
        } else {
          next.sofVazin = "";
        }
      }
      return next;
    });
  };

  const updateEditingField = (field, rawValue) => {
    setEditingDraft((prev) => {
      if (!prev) return prev;
      const next = { ...prev, [field]: rawValue };
      if (field === "yukBilan" || field === "yuksiz") {
        const yukBilan = parseFloat(
          field === "yukBilan" ? rawValue : next.yukBilan
        );
        const yuksiz = parseFloat(field === "yuksiz" ? rawValue : next.yuksiz);
        if (!Number.isNaN(yukBilan) && !Number.isNaN(yuksiz)) {
          const diff = Math.max(yukBilan - yuksiz, 0);
          next.sofVazin = diff.toFixed(2);
        } else {
          next.sofVazin = "";
        }
      }
      return next;
    });
  };

  const handleAddEntry = (event) => {
    event?.preventDefault();
    if (!formData.plateNumber || !formData.sofVazin) {
      return;
    }

    const newEntry = {
      id: `row-${Date.now()}`,
      plateNumber: formData.plateNumber.toUpperCase(),
      yukBilan: Number.parseFloat(formData.yukBilan) || 0,
      yuksiz: Number.parseFloat(formData.yuksiz) || 0,
      sofVazin: Number.parseFloat(formData.sofVazin) || 0,
      date: formData.date,
      price: Number.parseFloat(formData.price) || 0,
      checkNumber: formData.checkNumber || `CHK-${Math.floor(Math.random() * 9999).toString().padStart(4, "0")}`,
    };

    setEntries((prev) => [newEntry, ...prev]);
    setFormData({
      plateNumber: "",
      yukBilan: "",
      yuksiz: "",
      sofVazin: "",
      date: new Date().toISOString().slice(0, 10),
      price: "30000",
      checkNumber: "",
    });
  };

  const handleDelete = (id) => {
    setEntries((prev) => prev.filter((entry) => entry.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditingDraft(null);
    }
  };

  const beginEdit = (entry) => {
    setEditingId(entry.id);
    setEditingDraft({
      id: entry.id,
      plateNumber: entry.plateNumber,
      yukBilan: entry.yukBilan.toString(),
      yuksiz: entry.yuksiz.toString(),
      sofVazin: entry.sofVazin.toString(),
      date: entry.date,
      price: entry.price.toString(),
      checkNumber: entry.checkNumber,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingDraft(null);
  };

  const saveEdit = () => {
    if (!editingDraft) return;

    setEntries((prev) =>
      prev.map((entry) =>
        entry.id === editingDraft.id
          ? {
              ...entry,
              plateNumber: editingDraft.plateNumber.toUpperCase(),
              yukBilan: Number.parseFloat(editingDraft.yukBilan) || 0,
              yuksiz: Number.parseFloat(editingDraft.yuksiz) || 0,
              sofVazin: Number.parseFloat(editingDraft.sofVazin) || 0,
              date: editingDraft.date,
              price: Number.parseFloat(editingDraft.price) || 0,
              checkNumber: editingDraft.checkNumber,
            }
          : entry
      )
    );
    setEditingId(null);
    setEditingDraft(null);
  };

  const handleReload = () => {
    setEntries(initialEntries);
    setSearchTerm("");
    setEditingId(null);
    setEditingDraft(null);
  };

  const handleRelay = () => {
    const supportMessage = `Relay at ${new Date().toLocaleTimeString()}`;
    setEntries((prev) =>
      prev.map((entry, index) =>
        index === 0
          ? {
              ...entry,
              checkNumber: `${entry.checkNumber.split(" ")[0]} ${supportMessage}`,
            }
          : entry
      )
    );
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.overlay} />
      <header className={styles.topBar}>
        <div className={styles.branding}>
          <div className={styles.logoWrap}>
            <Image
              src="/camel-logo.jpg"
              alt="Camel caravan logo"
              fill
              sizes="120px"
              style={{ objectFit: "cover" }}
              priority
            />
          </div>
          <div className={styles.brandText}>
            <span className={styles.brandTitle}>Caravan Weighbridge</span>
            <span className={styles.brandSubtitle}>
              Precision cargo tracking across the dunes
            </span>
          </div>
        </div>
        <div className={styles.actionsGroup}>
          <button
            type="button"
            className={styles.actionButton}
            onClick={handleAddEntry}
            data-action="add"
          >
            Add
          </button>
          <button
            type="button"
            className={styles.actionButton}
            onClick={() => {
              if (editingId) {
                saveEdit();
              } else if (filteredEntries.length > 0) {
                beginEdit(filteredEntries[0]);
              }
            }}
            data-action="edit"
          >
            Edit
          </button>
          <button
            type="button"
            className={styles.actionButton}
            onClick={() => {
              if (filteredEntries.length > 0) {
                handleDelete(filteredEntries[0].id);
              }
            }}
            data-action="delete"
          >
            Delete
          </button>
          <button
            type="button"
            className={styles.actionButton}
            onClick={() => window.print()}
            data-action="print"
          >
            Print
          </button>
          <button
            type="button"
            className={styles.actionButton}
            onClick={handleReload}
            data-action="reload"
          >
            Reload
          </button>
          <button
            type="button"
            className={styles.actionButton}
            onClick={handleRelay}
            data-action="relay"
          >
            Relay
          </button>
        </div>
        <div className={styles.alarm}>
          <span className={styles.alarmBeacon} aria-hidden />
          <span className={styles.alarmText}>Alarm Active</span>
        </div>
      </header>

      <section className={styles.controlPanel}>
        <form className={styles.form} onSubmit={handleAddEntry}>
          <div className={styles.field}>
            <label htmlFor="plateNumber">Plate Number</label>
            <input
              id="plateNumber"
              value={formData.plateNumber}
              onChange={(event) =>
                updateFormField("plateNumber", event.target.value)
              }
              placeholder="e.g. 50C-123AB"
              required
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="checkNumber">Check Number</label>
            <input
              id="checkNumber"
              value={formData.checkNumber}
              onChange={(event) =>
                updateFormField("checkNumber", event.target.value)
              }
              placeholder="CHK-0001"
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="yukBilan">Yuk bilan (Kg)</label>
            <input
              id="yukBilan"
              type="number"
              value={formData.yukBilan}
              onChange={(event) =>
                updateFormField("yukBilan", event.target.value)
              }
              min="0"
              required
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="yuksiz">Yuksiz (Kg)</label>
            <input
              id="yuksiz"
              type="number"
              value={formData.yuksiz}
              onChange={(event) =>
                updateFormField("yuksiz", event.target.value)
              }
              min="0"
              required
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="sofVazin">Sof Vazin (Kg)</label>
            <input
              id="sofVazin"
              type="number"
              value={formData.sofVazin}
              onChange={(event) =>
                updateFormField("sofVazin", event.target.value)
              }
              min="0"
              readOnly
              className={styles.readOnly}
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="date">Date</label>
            <input
              id="date"
              type="date"
              value={formData.date}
              onChange={(event) => updateFormField("date", event.target.value)}
              required
            />
          </div>
          <div className={styles.field}>
            <label htmlFor="price">Summa</label>
            <input
              id="price"
              type="number"
              value={formData.price}
              onChange={(event) => updateFormField("price", event.target.value)}
              min="0"
            />
          </div>
          <button type="submit" className={styles.submit}>
            Save Entry
          </button>
        </form>

        <div className={styles.searchBar}>
          <span className={styles.moonIcon} aria-hidden>
            <svg viewBox="0 0 24 24" role="img">
              <path d="M21 12.79A9 9 0 0 1 11.21 3 7 7 0 1 0 21 12.79z" />
            </svg>
          </span>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search entries"
          />
        </div>
      </section>

      <section className={styles.tableSection}>
        <div className={styles.tableWrapper}>
          <table>
            <thead>
              <tr>
                <th>Plate_Number</th>
                <th>Check_Number</th>
                <th>Yuk_bilan</th>
                <th>Yuksiz</th>
                <th>Sof_Vazin</th>
                <th>Sana (Date)</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEntries.map((entry) => {
                const isEditing = editingId === entry.id;
                return (
                  <tr
                    key={entry.id}
                    className={
                      searchValue ? styles.searchMatch : undefined
                    }
                  >
                    <td>
                      {isEditing ? (
                        <input
                          value={editingDraft?.plateNumber ?? ""}
                          onChange={(event) =>
                            updateEditingField("plateNumber", event.target.value)
                          }
                        />
                      ) : (
                        entry.plateNumber
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input
                          value={editingDraft?.checkNumber ?? ""}
                          onChange={(event) =>
                            updateEditingField("checkNumber", event.target.value)
                          }
                        />
                      ) : (
                        entry.checkNumber
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input
                          type="number"
                          value={editingDraft?.yukBilan ?? ""}
                          onChange={(event) =>
                            updateEditingField("yukBilan", event.target.value)
                          }
                        />
                      ) : (
                        `${formatNumber(entry.yukBilan)} kg`
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input
                          type="number"
                          value={editingDraft?.yuksiz ?? ""}
                          onChange={(event) =>
                            updateEditingField("yuksiz", event.target.value)
                          }
                        />
                      ) : (
                        `${formatNumber(entry.yuksiz)} kg`
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input
                          type="number"
                          value={editingDraft?.sofVazin ?? ""}
                          onChange={(event) =>
                            updateEditingField("sofVazin", event.target.value)
                          }
                          readOnly
                          className={styles.readOnly}
                        />
                      ) : (
                        `${formatNumber(entry.sofVazin)} kg`
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input
                          type="date"
                          value={editingDraft?.date ?? ""}
                          onChange={(event) =>
                            updateEditingField("date", event.target.value)
                          }
                        />
                      ) : (
                        entry.date
                      )}
                    </td>
                    <td>
                      {isEditing ? (
                        <input
                          type="number"
                          value={editingDraft?.price ?? ""}
                          onChange={(event) =>
                            updateEditingField("price", event.target.value)
                          }
                        />
                      ) : (
                        `${formatNumber(entry.price)}`
                      )}
                    </td>
                    <td className={styles.rowActions}>
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            onClick={saveEdit}
                            className={styles.rowButton}
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            onClick={cancelEdit}
                            className={styles.rowButton}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => beginEdit(entry)}
                            className={styles.rowButton}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(entry.id)}
                            className={styles.rowButton}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
              {!filteredEntries.length && (
                <tr>
                  <td colSpan={8} className={styles.emptyState}>
                    No entries match the current search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
