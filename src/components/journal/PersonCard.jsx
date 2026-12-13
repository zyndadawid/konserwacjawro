import { people } from '../../data/people';
import Content from '../i18n/Content';
export default function PersonCard({ member, editorial = false }) {
  const person = people[member.personId];
  return <div className={`profile-member${editorial ? ' editorial-member' : ''}`}>
    {member.roleKey && <Content as="p" className="editorial-role" contentKey={member.roleKey} />}
    <h2>{person.name}</h2><Content as="p" contentKey={member.descriptionKey} />
  </div>;
}
