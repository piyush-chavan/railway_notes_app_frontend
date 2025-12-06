import React, { useEffect, useState } from 'react'

export default function NotesPage() {
    const API_BASE_URL = "https://railway-notes-app-backend.onrender.com/"
    const [data, setData] = useState(null)
    const [openinput, setopeninput] = useState(false)
    const [note,setNote] = useState("")
    const getNotes = async () => {
        var results = await fetch(API_BASE_URL)
        results = await results.json()
        if (results) {
            setData(results)
        }
    }
    const addNote = async()=>{
        var msg = await fetch(API_BASE_URL,{
            method:'post',
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({note})
        })
        if(msg){
            alert("Note added !")
            getNotes()
            setNote("")
        }
    }
    useEffect(() => {
        getNotes()
    }, [])
    return (
        <div>
            <div className="top-box">
                <div style={{ alignContent: 'center', justifyContent: 'center' }}>
                    <span style={{ paddingRight: '30px' }} className='note-title'>Notes</span>
                    <button onClick={() => setopeninput(!openinput)} className={openinput?"btn btn-danger":"btn btn-success"}>{openinput?<><i class="fa-solid fa-ban"></i> Hide </>:<> <i class="fa-solid fa-plus"></i> Add Note</>}</button>
                </div>
                {
                    openinput ?
                        <div className="input-box">
                            <div class="input-group mb-3">
                                <span class="input-group-text" id="inputGroup-sizing-default">New Note</span>
                                <input value={note} onChange={(e)=>setNote(e.target.value)} placeholder='Add Note' type="text" class="form-control" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-default" />
                            </div>
                            <button onClick={()=>addNote()} className='btn btn-warning'><i class="fa-solid fa-floppy-disk"></i> Save</button>
                        </div>
                        : null
                }
            </div>
            <div className="notes-container">

                {
                    data ?
                        data.map((item) =>
                            <>
                                <div className="note-card">
                                    <p className='note-title'>{item.note}</p>
                                    <p className='note-meta'>{item.time}</p>
                                </div>
                            </>
                        )
                        : null
                }
            </div>
        </div>
    )
}
