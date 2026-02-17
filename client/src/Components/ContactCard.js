import Card from 'react-bootstrap/Card';
import {Button} from 'react-bootstrap'
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { deleteContact } from '../Redux/Actions';

const ContactCard = ({ el }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    dispatch(deleteContact(el._id));
  };

  return (
    <Card style={{ width: '18rem' }}>
      <Card.Body>
        <Card.Title>{el.name}</Card.Title>
        <Card.Subtitle className="mb-2 text-muted">{el.age}</Card.Subtitle>
        <Card.Text>
          {el.email}
        </Card.Text>
        <Link to={`/EditContact/${el._id}`}><Button variant='primary'>Edit</Button></Link>
        <Button onClick={handleDelete} variant='danger'>Delete</Button>
      </Card.Body>
    </Card>
  )
}

export default ContactCard
