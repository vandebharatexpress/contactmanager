import React, { useState } from "react";
import ContactForm from "./ContactForm";
import ContactList from "./ContactList";
import Footer from "./Footer";
import "./styles.css";

function App() {
    const [contacts, setContacts] = useState([]);
    const [page, setPage] = useState("home");

    const addContact = (contact) => {
        setContacts([...contacts, contact]);
        alert(`${contact.name} added successfully!`);
    };

    return (
        <div>
            <h1 style={{ color: "blue" }}>
                Contact Manager
            </h1>

            <button onClick={() => setPage("home")}>
                Add Contact
            </button>

            <button onClick={() => setPage("contacts")}>
                Contact List
            </button>

            {page === "home" ?
                <ContactForm onAdd={addContact} /> :
                <ContactList contacts={contacts} />
            }

            <Footer />
        </div>
    );
}

export default App;
