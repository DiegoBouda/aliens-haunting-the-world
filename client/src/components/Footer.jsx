export default function Footer() {
  return (
    <footer>
      <p>Created by Ritik Daswani, Roman Tsoi, and Diego Bouda</p>
      <p>Data source:
        <a href="https://www.kaggle.com/datasets/sujaykapadnis/haunted-places" 
          target="_blank" 
          rel="noopener noreferrer"
        > Haunted Places Dataset</a> | 
        <a href="https://www.kaggle.com/datasets/NUFORC/ufo-sightings"
          target="_blank" 
          rel="noopener noreferrer"
        > UFO Sightings Dataset</a> |
        <a 
          href={'https://gitlab.com/dawson-cst-cohort-2026/520/section3/teams' + 
            '/teamdiegoritikroman/520-project-tsoi-bouda-daswani'}
          target="_blank" 
          rel="noopener noreferrer"
        > GitLab Repo</a>
      </p>
    </footer>
  );
}