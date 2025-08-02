"use client";

import { useState, useEffect } from "react";

// TODO: SOLID VIOLATION - This component violates Single Responsibility Principle (SRP)
// It handles: UI rendering, state management, data persistence, validation, filtering, and business logic
// Should be split into: QuoteForm, QuoteList, QuoteItem, useQuotes hook, validation utils, storage service

interface Quote {
  id: string;
  text: string;
  author: string;
  source?: string;
  isFavorite: boolean;
  createdAt: Date;
}

export default function QuoteVault() {
  // TODO: SOLID VIOLATION - All state mixed together, no separation of concerns
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [newQuoteText, setNewQuoteText] = useState("");
  const [newQuoteAuthor, setNewQuoteAuthor] = useState("");
  const [newQuoteSource, setNewQuoteSource] = useState("");
  const [filter, setFilter] = useState<"all" | "favorites">("all");
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // TODO: SOLID VIOLATION - Dependency Inversion Principle (DIP)
  // Component directly depends on localStorage concrete implementation
  // Should depend on an abstract storage interface
  useEffect(() => {
    const stored = localStorage.getItem("quotes");
    if (stored) {
      const parsedQuotes = JSON.parse(stored).map((q: any) => ({
        ...q,
        createdAt: new Date(q.createdAt),
      }));
      setQuotes(parsedQuotes);
    }
  }, []);

  // TODO: SOLID VIOLATION - Another DIP violation - direct localStorage usage
  // Also violates SRP - persistence logic mixed with component logic
  const saveToStorage = (quotesToSave: Quote[]) => {
    localStorage.setItem("quotes", JSON.stringify(quotesToSave));
  };

  // TODO: SOLID VIOLATION - Open/Closed Principle (OCP)
  // Validation logic is hardcoded here, not extensible
  // Adding new validation rules requires modifying this function
  const validateQuote = (text: string, author: string): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!text.trim()) {
      newErrors.text = "Quote text is required";
    } else if (text.length < 10) {
      newErrors.text = "Quote must be at least 10 characters";
    } else if (text.length > 500) {
      newErrors.text = "Quote must be less than 500 characters";
    }

    if (!author.trim()) {
      newErrors.author = "Author is required";
    } else if (author.length < 2) {
      newErrors.author = "Author name must be at least 2 characters";
    } else if (author.length > 100) {
      newErrors.author = "Author name must be less than 100 characters";
    }

    // TODO: SOLID VIOLATION - Magic strings and hardcoded validation rules
    // Should be configurable and extensible
    if (text.includes("badword") || author.includes("badword")) {
      newErrors.general = "Content contains inappropriate language";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // TODO: SOLID VIOLATION - SRP - This function does too many things:
  // validation, ID generation, object creation, state update, persistence
  const addQuote = () => {
    if (!validateQuote(newQuoteText, newQuoteAuthor)) {
      return;
    }

    // TODO: SOLID VIOLATION - DIP - Direct dependency on Date constructor and Math.random
    // Should inject time/ID generation services
    const newQuote: Quote = {
      id: Math.random().toString(36).substr(2, 9), // Poor ID generation
      text: newQuoteText.trim(),
      author: newQuoteAuthor.trim(),
      source: newQuoteSource.trim() || undefined,
      isFavorite: false,
      createdAt: new Date(),
    };

    const updatedQuotes = [...quotes, newQuote];
    setQuotes(updatedQuotes);
    saveToStorage(updatedQuotes);

    // TODO: SOLID VIOLATION - SRP - Form reset logic mixed with business logic
    setNewQuoteText("");
    setNewQuoteAuthor("");
    setNewQuoteSource("");
    setIsFormVisible(false);
    setErrors({});
  };

  // TODO: SOLID VIOLATION - SRP - Update logic mixed with component
  const updateQuote = () => {
    if (!editingId || !validateQuote(newQuoteText, newQuoteAuthor)) {
      return;
    }

    const updatedQuotes = quotes.map((quote) =>
      quote.id === editingId
        ? {
            ...quote,
            text: newQuoteText.trim(),
            author: newQuoteAuthor.trim(),
            source: newQuoteSource.trim() || undefined,
          }
        : quote
    );

    setQuotes(updatedQuotes);
    saveToStorage(updatedQuotes);
    setEditingId(null);
    setNewQuoteText("");
    setNewQuoteAuthor("");
    setNewQuoteSource("");
    setErrors({});
  };

  // TODO: SOLID VIOLATION - SRP - Delete logic mixed with component
  const deleteQuote = (id: string) => {
    // TODO: SOLID VIOLATION - OCP - Hardcoded confirmation, not extensible
    if (window.confirm("Are you sure you want to delete this quote?")) {
      const updatedQuotes = quotes.filter((quote) => quote.id !== id);
      setQuotes(updatedQuotes);
      saveToStorage(updatedQuotes);
    }
  };

  // TODO: SOLID VIOLATION - SRP - Favorite toggle logic mixed with component
  const toggleFavorite = (id: string) => {
    const updatedQuotes = quotes.map((quote) =>
      quote.id === id ? { ...quote, isFavorite: !quote.isFavorite } : quote
    );
    setQuotes(updatedQuotes);
    saveToStorage(updatedQuotes);
  };

  // TODO: SOLID VIOLATION - SRP - Edit mode logic mixed with component
  const startEdit = (quote: Quote) => {
    setEditingId(quote.id);
    setNewQuoteText(quote.text);
    setNewQuoteAuthor(quote.author);
    setNewQuoteSource(quote.source || "");
    setIsFormVisible(true);
    setErrors({});
  };

  // TODO: SOLID VIOLATION - SRP - Cancel logic mixed with component
  const cancelEdit = () => {
    setEditingId(null);
    setNewQuoteText("");
    setNewQuoteAuthor("");
    setNewQuoteSource("");
    setIsFormVisible(false);
    setErrors({});
  };

  // TODO: SOLID VIOLATION - OCP - Filtering logic hardcoded, not extensible
  // Adding new filter types requires modifying this function
  const filteredQuotes = quotes
    .filter((quote) => {
      if (filter === "favorites") {
        return quote.isFavorite;
      }
      return true; // 'all'
    })
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  // TODO: SOLID VIOLATION - SRP - Date formatting logic mixed with component
  // Should be in a separate utility
  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-blue-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* TODO: SOLID VIOLATION - UI components mixed with business logic, no component separation */}
        <header className="text-center my-20">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
            📚 Quote Vault
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Collect and treasure your favorite quotes
          </p>
        </header>

        {/* TODO: SOLID VIOLATION - Complex conditional rendering logic in main component */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
              {editingId ? "Edit Quote" : "Add New Quote"}
            </h2>
            <button
              onClick={() =>
                isFormVisible ? cancelEdit() : setIsFormVisible(true)
              }
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              {isFormVisible ? "Cancel" : "+ Add Quote"}
            </button>
          </div>

          {/* TODO: SOLID VIOLATION - Form validation UI logic mixed with business logic */}
          {isFormVisible && (
            <div className="space-y-4">
              {errors.general && (
                <div className="p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                  {errors.general}
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Quote Text *
                </label>
                <textarea
                  value={newQuoteText}
                  onChange={(e) => setNewQuoteText(e.target.value)}
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white ${
                    errors.text ? "border-red-500" : "border-gray-300"
                  }`}
                  rows={3}
                  placeholder="Enter the quote..."
                />
                {errors.text && (
                  <p className="text-red-500 text-sm mt-1">{errors.text}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Author *
                </label>
                <input
                  type="text"
                  value={newQuoteAuthor}
                  onChange={(e) => setNewQuoteAuthor(e.target.value)}
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white ${
                    errors.author ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Quote author..."
                />
                {errors.author && (
                  <p className="text-red-500 text-sm mt-1">{errors.author}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Source (Optional)
                </label>
                <input
                  type="text"
                  value={newQuoteSource}
                  onChange={(e) => setNewQuoteSource(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                  placeholder="Book, speech, etc..."
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={editingId ? updateQuote : addQuote}
                  className="px-6 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                >
                  {editingId ? "Update Quote" : "Save Quote"}
                </button>
                <button
                  onClick={cancelEdit}
                  className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* TODO: SOLID VIOLATION - Filter UI logic hardcoded, not extensible */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === "all"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              All Quotes ({quotes.length})
            </button>
            <button
              onClick={() => setFilter("favorites")}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === "favorites"
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              ⭐ Favorites ({quotes.filter((q) => q.isFavorite).length})
            </button>
          </div>
        </div>

        {/* TODO: SOLID VIOLATION - Quote list rendering mixed with business logic */}
        <div className="space-y-4">
          {filteredQuotes.length === 0 ? (
            <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-lg shadow">
              <p className="text-gray-500 dark:text-gray-400 text-lg">
                {filter === "favorites"
                  ? "No favorite quotes yet. Start by marking some quotes as favorites!"
                  : "No quotes yet. Add your first inspiring quote!"}
              </p>
            </div>
          ) : (
            filteredQuotes.map((quote) => (
              // TODO: SOLID VIOLATION - Quote item rendering should be a separate component
              <div
                key={quote.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow p-6"
              >
                <div className="flex justify-between items-start mb-3">
                  <blockquote className="text-lg text-gray-800 dark:text-white italic flex-1">
                    "{quote.text}"
                  </blockquote>
                  <div className="flex gap-2 ml-4">
                    {/* TODO: SOLID VIOLATION - Action buttons logic mixed with rendering */}
                    <button
                      onClick={() => toggleFavorite(quote.id)}
                      className={`p-2 rounded-lg transition-all cursor-pointer duration-200 hover:scale-125 ${
                        quote.isFavorite
                          ? "text-yellow-500 hover:text-yellow-600"
                          : "text-gray-400 hover:text-yellow-500"
                      }`}
                      title={
                        quote.isFavorite
                          ? "Remove from favorites"
                          : "Add to favorites"
                      }
                    >
                      ⭐
                    </button>
                    <button
                      onClick={() => startEdit(quote)}
                      className="p-2 text-blue-500 hover:scale-125 cursor-pointer hover:text-blue-600 rounded-lg transition-all duration-200"
                      title="Edit quote"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => deleteQuote(quote.id)}
                      className="p-2 text-red-500 hover:text-red-600 hover:scale-125 cursor-pointer rounded-lg transition-all duration-200"
                      title="Delete quote"
                    >
                      🗑️
                    </button>
                  </div>
                </div>

                <footer className="text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="font-medium">— {quote.author}</span>
                      {quote.source && (
                        <span className="ml-2">({quote.source})</span>
                      )}
                    </div>
                    <span className="text-xs">
                      {formatDate(quote.createdAt)}
                    </span>
                  </div>
                </footer>
              </div>
            ))
          )}
        </div>

        {/* TODO: SOLID VIOLATION - Footer rendering mixed with main component */}
        <footer className="text-center mt-12 text-gray-500 dark:text-gray-400">
          <p>Built with ❤️ for quote enthusiasts</p>
          <p className="text-sm mt-1">
            This app demonstrates SOLID principle violations for educational
            purposes
          </p>
        </footer>
      </div>
    </div>
  );
}
