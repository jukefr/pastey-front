"use client";
import { useEffect, useState } from "react";
import { useInput, useTextArea } from "../../../input";

export default function Login({ params }: { params: { id: string } }) {
  const [title, Title] = useInput("text");
  const [description, Description] = useInput("text");
  const [language, Language] = useInput("text");
  const [content, Content] = useTextArea();
  const [paste, setPaste] = useState("");
  const [res, setRes] = useState("");

  useEffect(() => {
    getPaste()
  }, [])

  const edit = async (e: any) => {
    e.preventDefault();
    try {
      const response = await fetch(
        `https://pastey.paas.juke.fr/pastes/${params.id}`,
        {
          method: "PATCH",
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
        }
      );

      if (response.status !== 200) return setRes(await response.text());

      const { id } = await response.json();
      if (id) return getPaste();
      return setRes(await response.text());
    } catch (err: any) {
      setRes(err.message);
    }
  };

  const getPaste = async () => {
    try {
      const response = await fetch(
        `https://pastey.paas.juke.fr/pastes/${params.id}`
      );

      if (response.status !== 200) return setRes(await response.text());

      const { title, description, language, content } = await response.json();
      return setPaste(`title: ${title}
description: ${description}
language: ${language}

${content}`);
    } catch (err: any) {
      setPaste(err.message);
    }
  };

  const deletePaste = async (e: any) => {
    e.preventDefault();
    try {
      const response = await fetch(
        `https://pastey.paas.juke.fr/pastes/${params.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("access_token")}`,
          },
        }
      );

      if (response.status !== 204) return setRes(await response.text());

      return location.assign('/')
    } catch (err: any) {
      setRes(err.message);
    }
  };


  return (
    <div>
      <pre>
        <code>{paste}</code>
      </pre>
      <hr />
      <h3>edit</h3>
      title: {Title}
      <br />
      description: {Description}
      <br />
      language: {Language}
      <br />
      content: {Content}
      <br />
      <button onClick={edit}>Update</button>
      <hr />
      <button onClick={deletePaste}>delete</button>
      <hr />
      {res}
    </div>
  );
}
