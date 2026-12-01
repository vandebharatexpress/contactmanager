
import React from "react";

function ContactList({ contacts }) {

    return (
        <div>
            <h2>Contact List</h2>

            {contacts.map((contact, index) => (
                <div key={index}>
                    <h3>{contact.name}</h3>
                    <p>Phone: {contact.phone}</p>
                    <p>Email: {contact.email}</p>
                    <hr />
                </div>
            ))}
        </div>
    );
}

export default ContactList;
