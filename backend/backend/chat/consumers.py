# # without room

# # from channels.generic.websocket import AsyncWebsocketConsumer
# # import json
# # from .models import Message
# # from asgiref.sync import sync_to_async

# # class ChatConsumer(AsyncWebsocketConsumer):

# #     async def connect(self):
# #         self.room_group_name = "global_chat"

# #         await self.channel_layer.group_add(
# #             self.room_group_name,
# #             self.channel_name
# #         )

# #         await self.accept()

# #     async def disconnect(self, close_code):

# #         await self.channel_layer.group_discard(
# #             self.room_group_name,
# #             self.channel_name
# #         )

# #     async def receive(self, text_data):

# #         data = json.loads(text_data)

# #         message = data["message"]
# #         username = data["username"]

# #         await self.save_message(username, message)

# #         await self.channel_layer.group_send(
# #             self.room_group_name,
# #             {
# #                 "type": "chat_message",
# #                 "message": message,
# #                 "username": username
# #             }
# #         )

# #     async def chat_message(self, event):

# #         await self.send(text_data=json.dumps({
# #             "message": event["message"],
# #             "username": event["username"]
# #         }))

# #     @sync_to_async
# #     def save_message(self, username, message):
# #         Message.objects.create(
# #             username=username,
# #             content=message
# #         )




# # =================================================

# # with room

# from channels.generic.websocket import AsyncWebsocketConsumer
# import json
# from .models import Message
# from asgiref.sync import sync_to_async

# class ChatConsumer(AsyncWebsocketConsumer):

#     async def connect(self):

#         self.room_name = self.scope["url_route"]["kwargs"]["room_name"]
#         self.room_group_name = f"chat_{self.room_name}"

#         await self.channel_layer.group_add(
#             self.room_group_name,
#             self.channel_name
#         )

#         await self.accept()

#         messages = await self.get_messages()

#         await self.send(text_data=json.dumps({
#             "history": messages
#         }))




#     async def disconnect(self, close_code):

#         await self.channel_layer.group_discard(
#             self.room_group_name,
#             self.channel_name
#         )

#     async def receive(self, text_data):

#         data = json.loads(text_data)

#         message = data["message"]
#         username = data["username"]

#         await self.save_message(username, message)

#         await self.channel_layer.group_send(
#             self.room_group_name,
#             {
#                 "type": "chat_message",
#                 "message": message,
#                 "username": username
#             }
#         )
# # before time stamp
#     # async def chat_message(self, event):

#     #     await self.send(text_data=json.dumps({
#     #         "message": event["message"],
#     #         "username": event["username"]
#     #     }))

# # After time stamp

#     async def chat_message(self, event):

#         from datetime import datetime

#         await self.send(text_data=json.dumps({
#             "message": event["message"],
#             "username": event["username"],
#             "time": datetime.now().strftime("%H:%M")
#         }))

#     @sync_to_async
#     def save_message(self, username, message):
#         Message.objects.create(
#             room=self.room_name,
#             username=username,
#             content=message
#         )

    
#     @sync_to_async
#     def get_messages(self):

#         messages = Message.objects.filter(room=self.room_name).order_by("timestamp")

#         # return [
#         #     {
#         #         "username": msg.username,
#         #         "message": msg.content
#         #     }
#         #     for msg in messages
#         # ]
#         return [
#             {
#                 "username": msg.username,
#                 "message": msg.content,
#                 "time": msg.timestamp.strftime("%H:%M")
#             }
#             for msg in messages
#         ]


# =========================== Better UI

from channels.generic.websocket import AsyncWebsocketConsumer
import json
from .models import Message
from asgiref.sync import sync_to_async


class ChatConsumer(AsyncWebsocketConsumer):

    async def connect(self):

        self.room_name = self.scope["url_route"]["kwargs"]["room_name"]
        self.room_group_name = f"chat_{self.room_name}"

        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )

        await self.accept()

        # send history
        messages = await self.get_messages()

        await self.send(text_data=json.dumps({
            "history": messages
        }))

        # notify join
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                "type": "user_join",
                "username": "A user"
            }
        )


    async def disconnect(self, close_code):

        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )


    async def receive(self, text_data):

        data = json.loads(text_data)

        # typing event
        if data.get("type") == "typing":

            await self.channel_layer.group_send(
                self.room_group_name,
                {
                    "type": "typing_event",
                    "username": data["username"]
                }
            )

            return

        message = data["message"]
        username = data["username"]

        await self.save_message(username, message)

        await self.channel_layer.group_send(
            self.room_group_name,
            {
                "type": "chat_message",
                "message": message,
                "username": username
            }
        )


    async def chat_message(self, event):

        from datetime import datetime

        await self.send(text_data=json.dumps({
            "message": event["message"],
            "username": event["username"],
            "time": datetime.now().strftime("%H:%M")
        }))


    async def typing_event(self, event):

        await self.send(text_data=json.dumps({
            "typing": event["username"]
        }))


    async def user_join(self, event):

        await self.send(text_data=json.dumps({
            "join": event["username"]
        }))


    @sync_to_async
    def save_message(self, username, message):

        Message.objects.create(
            room=self.room_name,
            username=username,
            content=message
        )


    @sync_to_async
    def get_messages(self):

        messages = Message.objects.filter(room=self.room_name).order_by("timestamp")

        return [
            {
                "username": msg.username,
                "message": msg.content,
                "time": msg.timestamp.strftime("%H:%M")
            }
            for msg in messages
        ]