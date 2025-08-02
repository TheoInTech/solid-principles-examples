# Quote Vault - SOLID Principles Tutorial

📚 A Quote Collection App designed to demonstrate SOLID principle violations and refactoring techniques.

## 🎯 Purpose

This project is intentionally built with **poor architecture** that violates all five SOLID principles. It serves as a hands-on learning tool for understanding why SOLID principles matter and how to refactor toward better code architecture.

## 🚨 Warning: Bad Code Ahead!

This application is **deliberately messy** and violates software engineering best practices. The goal is to start with bad code and incrementally refactor it to demonstrate each SOLID principle.

## 📋 Features

- ✅ Add quotes with author and source information
- ✅ Edit existing quotes
- ✅ Delete quotes with confirmation
- ✅ Mark quotes as favorites
- ✅ Filter by all quotes or favorites only
- ✅ Persistent storage using localStorage
- ✅ Responsive design with dark mode support

## 🔴 Current SOLID Violations

### Single Responsibility Principle (SRP)

- ❌ Monolithic component handling UI, state, validation, persistence, and business logic
- ❌ 400+ lines in a single component

### Open/Closed Principle (OCP)

- ❌ Hard-coded validation rules
- ❌ Non-extensible filter system
- ❌ Rigid confirmation dialogs

### Liskov Substitution Principle (LSP)

- ❌ No abstractions for substitutable components
- ❌ Tight coupling to specific implementations

### Interface Segregation Principle (ISP)

- ❌ Large, monolithic interfaces
- ❌ Components forced to depend on unused interface members

### Dependency Inversion Principle (DIP)

- ❌ Direct dependencies on localStorage, Date, Math.random
- ❌ Tightly coupled to browser APIs
- ❌ No abstraction layers

## 🚀 Getting Started

1. **Install dependencies:**

   ```bash
   pnpm install
   ```

2. **Run the development server:**

   ```bash
   pnpm dev
   ```

3. **Open the app:**
   Navigate to [http://localhost:3000](http://localhost:3000)

4. **Explore the violations:**
   - Read through `src/app/page.tsx` and note the TODO comments
   - Try adding quotes, editing, and using filters
   - Notice how everything is crammed into one component

## 📚 Learning Path

1. **Understand the current code** - Run the app and read through the violations
2. **Read the documentation** - Check out `SOLID-VIOLATIONS.md` for detailed explanations
3. **Plan your refactoring** - Decide which principle to tackle first
4. **Refactor incrementally** - Make small changes while preserving functionality
5. **Compare before/after** - See how SOLID principles improve the codebase

## 📖 Educational Resources

- **SOLID-VIOLATIONS.md** - Detailed breakdown of each violation and refactoring opportunities
- **TODO comments** - Inline explanations of specific violations
- **Component structure** - See how monolithic code becomes hard to maintain

## 🛠 Tech Stack

- **Next.js 15** - React framework with App Router
- **React 19** - Latest React with concurrent features
- **TypeScript** - Type safety (though poorly used in current code)
- **Tailwind CSS** - Utility-first styling
- **localStorage** - Client-side persistence (tightly coupled)

## 🎯 Refactoring Goals

After refactoring, you should achieve:

- ✅ Separated concerns with focused components
- ✅ Extensible validation and filtering systems
- ✅ Abstracted storage layer
- ✅ Dependency injection
- ✅ Testable, maintainable code
- ✅ Clear separation between UI and business logic

## 📝 License

This project is for educational purposes. Feel free to use it for learning and teaching SOLID principles!

---

**Remember**: This is intentionally bad code! Don't use this as a template for real applications. The goal is to learn by refactoring it into something better. 🎓
