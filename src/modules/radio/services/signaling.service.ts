interface Peer {

    socketId: string;

    userId: string;

    role: string;

}

class SignalingService {

    private peers = new Map<string, Peer>();

    addPeer(
        socketId: string,
        userId: string,
        role: string
    ) {

        this.peers.set(socketId, {
            socketId,
            userId,
            role
        });

    }

    removePeer(socketId: string) {

        this.peers.delete(socketId);

    }

    getPeer(socketId: string) {

        return this.peers.get(socketId);

    }

    getAllPeers() {

        return [...this.peers.values()];

    }

    getRJ() {

        return [...this.peers.values()]
            .find(

                peer =>

                    peer.role === "admin" ||

                    peer.role === "rj"

            );

    }

    getStudents() {

        return [...this.peers.values()]
            .filter(

                peer =>

                    peer.role === "student"

            );

    }

}

export default new SignalingService();