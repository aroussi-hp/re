import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import prodo from './prodo';
import 'bootstrap/dist/css/bootstrap.min.css';
const Cardss = () => {
  return (
    <div>
         <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={prodo.image} />
      <Card.Body>
        <Card.Title>{prodo.name}</Card.Title>
        <Card.Text>
          {prodo.discrption}
        </Card.Text>
        <Button variant="primary">{prodo.price}</Button>
      </Card.Body>
    </Card>
    </div>
  )
}

export default Cardss
