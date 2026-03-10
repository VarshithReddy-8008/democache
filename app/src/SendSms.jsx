import React, { useState } from "react";
import axios from "axios";

const SendSms = () => {

    const [phone, setPhone] = useState("");
    const [message, setMessage] = useState("");
    const [responseMsg, setResponseMsg] = useState("");
    const [loading, setLoading] = useState(false);

    const sendSms = async () => {

        if (!phone || !message) {
            setResponseMsg("Please fill all fields");
            return;
        }

        try {
            setLoading(true);
            setResponseMsg("");

            const response = await axios.get(
                "http://localhost:8080/sms/send",
                {
                    params: {
                        phone: phone,
                        message: message
                    }
                }
            );

            setResponseMsg(response.data);
        } 
        catch (error) {

            if (error.response) {
                setResponseMsg("Error: " + error.response.status);
            } else {
                setResponseMsg("Server not reachable");
            }
        } 
        finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <h2>Send SMS</h2>

            <input
                type="text"
                placeholder="Enter phone number (+91XXXXXXXXXX)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={styles.input}
            />

            <textarea
                placeholder="Enter your message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                style={styles.textarea}
            />

            <button onClick={sendSms} style={styles.button}>
                {loading ? "Sending..." : "Send SMS"}
            </button>

            {responseMsg && (
                <p style={styles.response}>{responseMsg}</p>
            )}
        </div>
    );
};

const styles = {
    container: {
        width: "350px",
        margin: "100px auto",
        padding: "30px",
        backgroundColor: "#ffffff",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        textAlign: "center"
    },
    input: {
        width: "100%",
        padding: "10px",
        marginBottom: "15px",
        borderRadius: "6px",
        border: "1px solid #ccc"
    },
    textarea: {
        width: "100%",
        padding: "10px",
        marginBottom: "15px",
        borderRadius: "6px",
        border: "1px solid #ccc"
    },
    button: {
        width: "100%",
        padding: "10px",
        backgroundColor: "#007bff",
        color: "white",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer"
    },
    response: {
        marginTop: "15px",
        fontWeight: "bold"
    }
};

export default SendSms;
