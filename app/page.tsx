"use client";
import Link from "next/link";
import { useInput, useTextArea } from "../input";
import { useState } from "react";

export default function Home() {
  const [title, Title] = useInput("text");
  const [description, Description] = useInput("text");
  const [language, Language] = useInput("text");
  const [content, Content] = useTextArea();
  const [res, setRes] = useState("");

  const create = async (e: any) => {
    e.preventDefault();
    try {
      const response = await fetch("https://pastey.paas.juke.fr/pastes", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("access_token")}`,
        },
        body: JSON.stringify({
          title,
          description,
          language,
          content,
        }),
      });

      if (response.status !== 201) return setRes(await response.text());

      const { id } = await response.json();
      if (id) return setRes(`Paste with id ${id} created. ${window.location}paste/${id}`);
      return setRes(await response.text());
    } catch (err: any) {
      setRes(err.message);
    }
  };

  return (
    <div>
      <h1>New Paste</h1>
      <hr />
      title: {Title}
      <br />
      description: {Description}
      <br />
      language: {Language}
      <br />
      content: {Content}
      <br />
      <button onClick={create}>Create</button>
      <h3>{res}</h3>
    </div>
  );
}
