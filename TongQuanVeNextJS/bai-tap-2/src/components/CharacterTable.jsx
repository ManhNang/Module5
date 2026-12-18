import styles from './CharacterTable.module.css';

const TABLE_HEADERS = [
  'Tên (Name)',
  'Giới tính (Gender)',
  'Tuổi (Age)',
  'Màu mắt (Eye Color)',
  'Màu tóc (Hair Color)',
];

export default function CharacterTable({ characters = [] }) {
  if (characters.length === 0) {
    return (
      <p className={styles.emptyState}>
        Không có dữ liệu nhân vật nào để hiển thị.
      </p>
    );
  }

  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            {TABLE_HEADERS.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {characters.map((person) => (
            <tr key={person.id}>
              <td className={styles.nameCell}>{person.name}</td>
              <td>{person.gender || 'N/A'}</td>
              <td>{person.age || 'N/A'}</td>
              <td>{person.eye_color || 'N/A'}</td>
              <td>{person.hair_color || 'N/A'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}