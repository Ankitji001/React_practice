

export default function Greeting() {
    const name='Ankit'
    const sum=2+3
    const htmlString='<strong> this is raw HTML </strong>'
  return (
    <>
    <h2>JSX examples</h2>
    <p>Hello , {name}!</p>
    <p>2+3 ={sum}</p>
    <p>{true? 'This shows when true': 'This shows when false'}</p>
                                                                                                                                
    {/**safe rendering of raw HTML only when necessary */}
  <div dangerouslySetInnerHTML={{ __html: htmlString }} />

    </>
  )
}
 