
import React, { Component } from "react";

class ContactForm extends Component {

    state = {
        name: "",
        phone: "",
        email: ""
    };

    handleChange = (e) => {
        this.setState({
            [e.target.name]: e.target.value
        });
    };

    handleSubmit = (e) => {
        e.preventDefault();

        const { name, phone, email } = this.state;

        this.props.onAdd({ name, phone, email });

        this.setState({
            name: "",
            phone: "",
            email: ""
        });
    };

    render() {
        return (
            <form onSubmit={this.handleSubmit}>
                <h2>Add Contact</h2>

                <input
                    name="name"
                    placeholder="Enter Name"
                    value={this.state.name}
                    onChange={this.handleChange}
                    required
                />

                <input
                    name="phone"
                    placeholder="Enter Phone"
                    value={this.state.phone}
                    onChange={this.handleChange}
                    required
                />

                <input
                    name="email"
                    placeholder="Enter Email"
                    value={this.state.email}
                    onChange={this.handleChange}
                    required
                />

                <button type="submit">
                    Add Contact
                </button>
            </form>
        );
    }
}

export default ContactForm;
