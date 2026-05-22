import type { PeopleData, PersonData } from '../../@types/people';

type PeopleTableProps = {
  title?: string;
  data: PeopleData;
};
export function PeopleTable({ data, title }: PeopleTableProps) {

  return (
    <table>
      {title && (<caption>{title}</caption>)}
      <PeopleTableHeader />
      <tbody>
        {data.map(person => (
          <PeopleTableRow key={person.id} {...person} />
        ))}
      </tbody>
    </table>
  );
}

function PeopleTableHeader() {
  return (
    <thead>
      <tr>
        <th>Nom complet</th>
        <th>Surnom</th>
        <th>Date de naissance</th>
        <th>Genre</th>
      </tr>
    </thead>
  );
}

type PeopleTableRowProps = PersonData & {
  className?: string;
  onPersonClick?: () => void;
};
function PeopleTableRow({ firstName, lastName, nickname, birthDate, gender }: PeopleTableRowProps) {

  return (
    <tr>
      <td>{firstName} {lastName}</td>
      <td>{nickname}</td>
      <td>{birthDate.toLocaleDateString('fr-be', { dateStyle: 'long' })}</td>
      <td>{gender}</td>
    </tr>
  );
}