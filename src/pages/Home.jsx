import React, { useEffect, useState } from 'react'
import { Col, Container, Dropdown, Row } from 'react-bootstrap'
import { getallservicesApi } from '../services/allApi'

function Home() {

    const [services,setServices] = useState({
Fashion:["Dresses", "Shirts"], Electronics:["Mobile", "Laptop"], Household:["Kitchen", "Furniture"]
    })

const fetchservices = async ()=>{
    const result = await getallservicesApi()
    console.log(result);
    
}
useEffect(()=>{
    fetchservices()
},[])

  return (
    <>
    <Container>
        <Row>
            <Col md={2}></Col>
            <Col md={8}>
            <h1 className='m-3 text-center'>Explore Services</h1>
            <div className='d-flex justify-content-between'>

{Object.entries(services).map(([category, items]) => (
              <Dropdown key={category}>
                <Dropdown.Toggle variant="success" id={`dropdown-${category}`}>
                  {category}
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  {items.map((item, index) => (
                    <Dropdown.Item key={index}>{item}</Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown>
            ))}


            </div>
            </Col>
            <Col md={2}></Col>

        </Row>
    </Container>

    </>
)
}

export default Home