
"use client";
import { useEffect, useState } from "react";
import styles from "./page.module.css";


interface Repo {
  id: number;
  name: string;
  html_url: string;
  description: string;
  language: string;
  stargazers_count: number;
  forks_count: number;
}

interface User {
  avatar_url: string;
  name: string;
  login: string;
  bio: string;
}

export default function Home() {
  const [repos, setRepos] = useState<Repo[]>([]);
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
      Promise.all([
        fetch("https://api.github.com/users/odaiko42/repos?per_page=100&sort=updated").then((res) => {
          if (!res.ok) throw new Error("Erreur lors de la récupération des dépôts");
          return res.json();
        }),
        fetch("https://api.github.com/users/odaiko42").then((res) => {
          if (!res.ok) throw new Error("Erreur lors de la récupération de l'utilisateur");
          return res.json();
        })
      ])
        .then(([reposData, userData]) => {
          setRepos(reposData);
          setUser(userData);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
    }, []);

    return (
      <div className={styles.page}>
        <main className={styles.main}>
          {user && (
            <div className={styles.userBlock}>
              <img
                src={user.avatar_url}
                alt={user.login}
                width={96}
                height={96}
                className={styles.avatar}
              />
              <div className={styles.userInfo}>
                <h1 className={styles.userName}>{user.name || user.login}</h1>
                {user.bio && <p className={styles.userBio}>{user.bio}</p>}
                <a href={`https://github.com/${user.login}`} target="_blank" rel="noopener noreferrer" className={styles.userLink}>
                  @{user.login}
                </a>
              </div>
            </div>
          )}
          <div className={styles.intro}>
            <h1>Projets publics GitHub</h1>
            <p>Liste dynamique des dépôts publics de l'utilisateur <b>odaiko42</b>.</p>
          </div>
          {loading && <p style={{ color: '#b4befe' }}>Chargement des projets…</p>}
          {error && <p style={{ color: '#f38ba8' }}>{error}</p>}
          <div className={styles["projects-grid"]}>
            {repos.map((repo) => (
              <div key={repo.id} className={styles["project-card"]}>
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className={styles["project-title"]}>{repo.name}</a>
                <div className={styles["project-desc"]}>{repo.description || <span style={{ color: '#6c7086' }}>(Pas de description)</span>}</div>
                <div className={styles["project-meta"]}>
                  {repo.language && <span className="lang">🛠 {repo.language}</span>}
                  <span className="stars">★ {repo.stargazers_count}</span>
                  <span className="forks">🍴 {repo.forks_count}</span>
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    );
}
