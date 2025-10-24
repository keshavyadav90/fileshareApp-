// import { current, produce, Producer } from "immer";
// import { Alert } from "react-native";
// import { useChunkStore } from "../db/chunkStore";
// import { Buffer } from "buffer";






// export const receiveFileAck = async (
//     data: any,
//     socket: any,
//     setReceivedFiles: any,

// ) => {
//     const { setChunkStore, chunkStore } = useChunkStore.getState()
//     if (chunkStore) {
//         Alert.alert(" There are files which to be received wait Bro")
//         return
//     }
//     setReceivedFiles((prevData: any) =>
//         produce(prevData, (draft: any) => {
//             draft.push(data)
//         })
//     );

//     setChunkStore({
//         id: data?.id,
//         totalChunk: data?.totalChunks,
//         name: data?.name,
//         size: data?.size,
//         mimeType: data?.mimeType,
//         chunkArray: []
//     })
//     if (!socket) {
//         console.log("Socket not available")
//         return
//     }

//     try {
//         await new Promise((resolve) => setTimeout(resolve, 10))
//         console.log("FILE RECEIVED")
//         socket.write(JSON.stringify({ event: "send_chunk_ack", chunkNo: 0 }))
//         console.log("REQUESTED FOR FIRST CHUNK")
//     } catch (error) {
//         console.log("Error sending file :", error)
//     }



// }

// export const sendChunkAck = async (
//     chunkIndex: any,
//     socket: any,
//     setTotalSentBytes: any,
//     setSendFiles: any

// ) => {
//     const { currentChunkSet, resetCurrentChunkSet } = useChunkStore.getState()
//     if (!currentChunkSet) {
//         Alert.alert(" There are no chunk to be sent")
//         return
//     }
//     if (!socket) {
//         console.error(" Socket not available")
//     }

//     const totalChunks = currentChunkSet?.totalChunks

//     try {
//         await new Promise((resolve) => setTimeout(resolve, 10));
//         socket.write(JSON.stringify({
//             event: "send_chunk_ack",
//             chunk: currentChunkSet?.chunkArray[chunkIndex]?.toString('base64'),
//             chunkNo: chunkIndex

//         }))
//         setTotalSentBytes((prev: number) => prev + currentChunkSet?.chunkArray[chunkIndex]?.length)

//         if (chunkIndex + 2 > totalChunks) {
//             console.log("ALL CHUNK SENT SUCCESSFULL")
//                 setSendFiles((prevFiles : any) =>
//                    produce(prevFiles, (draftFile: any) => {
//                     const fileIndex = draftFile?.findIndex((f: any) => f.id === currentChunkSet.id)
//                     if (fileIndex !== -1) {
//                         draftFile[fileIndex].available = true
                    
// }}))
//             resetCurrentChunkSet()
 
//             }
//     } catch(error){
//         console.log("Error Sending Files :",error)
//     }

//  }


// export const receiveChunkAck = async (
//     chunk: any,
//     chunkNo: any,
//     socket: any,
//     setTotalReceivedBytes: any,
//     generateFile: any

// ) => {

//     const { chunkStore , resetChunkStore ,setChunkStore} = useChunkStore.getState()
//     if(! chunkStore) {
//         console.log("Chunk Store is null")
//         return
//     }
//     try{
//         const bufferChunk = Buffer.from(chunk , 'base64')
//         const updatedChunkArray = [...(chunkStore.chunkArrat || [])]
//         updatedChunkArray [chunkNo] = bufferChunk;
//         setChunkStore ({
//             ...chunkStore,
//             chunkArray : updatedChunkArray
//         })
//         setTotalReceivedBytes ((prevValue : number) => prevValue + bufferChunk.length)
//     } catch(error){
//         console.log("Error updateing chunk" , error)
//     }
    
//      if(!socket){
//         console.log("Socket not available")
//         return
//      }
//      if(chunk +1 === chunkStore?.totalChunks){
//         console.log("All Chunk Received ")
//         generateFile()
//         resetChunkStore ()
//         return
//      }

//      try{
//         await new Promise((resolve) => setTimeout(resolve, 10));
//         console.log( "REQUESTED FOR NEXT CHUNK " , chunkNo +1)
//         socket.write(JSON.stringify({ event : "send_chunk_ack" , chunkNo : chunkNo +1 }))

//      } catch(error){
//         console.error("Error sending file" , error)
//      }


//  }



import { current, produce, Producer } from "immer";
import { Alert } from "react-native";
import { useChunkStore } from "../db/chunkStore";
import { Buffer } from "buffer";

export const receiveFileAck = async (
    data: any,
    socket: any,
    setReceivedFiles: any,
) => {
    const { setChunkStore, chunkStore } = useChunkStore.getState();
    if (chunkStore) {
        Alert.alert("There are files which to be received wait Bro");
        return;
    }
    setReceivedFiles((prevData: any) =>
        produce(prevData, (draft: any) => {
            draft.push(data);
        })
    );

    setChunkStore({
        id: data?.id,
        totalChunk: data?.totalChunks,
        name: data?.name,
        size: data?.size,
        mimeType: data?.mimeType,
        chunkArray: []
    });
    
    if (!socket) {
        console.log("Socket not available");
        return;
    }

    try {
        await new Promise((resolve) => setTimeout(resolve, 10));
        console.log("FILE RECEIVED");
        socket.write(JSON.stringify({ event: "send_chunk_ack", chunkNo: 0 }));
        console.log("REQUESTED FOR FIRST CHUNK");
    } catch (error) {
        console.log("Error sending file:", error);
    }
};

export const sendChunkAck = async (
    chunkIndex: any,
    socket: any,
    setTotalSentBytes: any,
    setSendFiles: any
) => {
    const { currentChunkSet, resetCurrentChunkSet } = useChunkStore.getState();
    if (!currentChunkSet) {
        Alert.alert("There are no chunk to be sent");
        return;
    }
    if (!socket) {
        console.error("Socket not available");
        return;
    }

    const totalChunks = currentChunkSet?.totalChunks;

    try {
        await new Promise((resolve) => setTimeout(resolve, 10));
        socket.write(JSON.stringify({
            event: "send_chunk_ack",
            chunk: currentChunkSet?.chunkArray[chunkIndex]?.toString('base64'),
            chunkNo: chunkIndex
        }));
        setTotalSentBytes((prev: number) => prev + currentChunkSet?.chunkArray[chunkIndex]?.length);

        
        if (chunkIndex + 1 >= totalChunks) {
            console.log("ALL CHUNK SENT SUCCESSFULLY");
            setSendFiles((prevFiles: any) =>
                produce(prevFiles, (draftFile: any) => {
                    const fileIndex = draftFile?.findIndex((f: any) => f.id === currentChunkSet.id);
                    if (fileIndex !== -1) {
                        draftFile[fileIndex].available = true;
                    }
                })
            );
            resetCurrentChunkSet();
        }
    } catch (error) {
        console.log("Error Sending Files:", error);
    }
};

export const receiveChunkAck = async (
    chunk: any,
    chunkNo: any,
    socket: any,
    setTotalReceivedBytes: any,
    generateFile: any
) => {
    const { chunkStore, resetChunkStore, setChunkStore } = useChunkStore.getState();
    if (!chunkStore) {
        console.log("Chunk Store is null");
        return;
    }
    
    try {
        const bufferChunk = Buffer.from(chunk, 'base64');

        // Fixed: Changed chunkArrat to chunkArray

        const updatedChunkArray = [...(chunkStore.chunkArray || [])];
        updatedChunkArray[chunkNo] = bufferChunk;
        setChunkStore({
            ...chunkStore,
            chunkArray: updatedChunkArray
        });
        setTotalReceivedBytes((prevValue: number) => prevValue + bufferChunk.length);
    } catch (error) {
        console.log("Error updating chunk", error);
    }
    
    if (!socket) {
        console.log("Socket not available");
        return;
    }
    
    // Fixed: Changed chunk + 1 to chunkNo + 1
    if (chunkNo + 1 === chunkStore?.totalChunks) {
        console.log("All Chunk Received");
        generateFile();
        resetChunkStore();
        return;
    }

    try {
        await new Promise((resolve) => setTimeout(resolve, 10));
        console.log("REQUESTED FOR NEXT CHUNK", chunkNo + 1);
        socket.write(JSON.stringify({ event: "send_chunk_ack", chunkNo: chunkNo + 1 }));
    } catch (error) {
        console.error("Error sending file", error);
    }
};