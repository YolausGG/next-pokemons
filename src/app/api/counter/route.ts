
export async function GET(request: Request) {

    console.log({ method: request.method });

    return Response.json({
        method: 'GET',
        count: 22
    })
}

export async function POST(request: Request) {

    console.log({ method: request.method });

    return Response.json({ count: 333 })
}