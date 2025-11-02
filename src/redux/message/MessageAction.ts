import {MessageDTO, SendMessageRequestDTO} from "./MessageModel";
import {AppDispatch} from "../Store";
import {BASE_API_URL} from "../../config/Config";
import {AUTHORIZATION_PREFIX} from "../Constants";
import * as actionTypes from './MessageActionType';
import {UUID} from "node:crypto";

const MESSAGE_PATH = 'api/messages';

export const createMessage = (data: SendMessageRequestDTO, file?: File, token?: string) =>
  async (dispatch: AppDispatch) => {
    if (!token) return;

    const formData = new FormData();
    formData.append("chatId", data.chatId);
    if (data.content) formData.append("content", data.content);
    if (file) formData.append("file", file);

    try {
      const res = await fetch(`${BASE_API_URL}/api/messages/create`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`, // make sure the space after Bearer
        },
        body: formData,
      });

      if (!res.ok) {
        console.error("Error sending message", res.statusText);
        return;
      }

      const resData: MessageDTO = await res.json();
      dispatch({ type: "CREATE_NEW_MESSAGE", payload: resData });
    } catch (error: any) {
      console.error("Sending message failed", error);
    }
  };

export const getAllMessages = (chatId: UUID, token: string) => async (dispatch: AppDispatch): Promise<void> => {
    try {
        const res: Response = await fetch(`${BASE_API_URL}/${MESSAGE_PATH}/chat/${chatId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `${AUTHORIZATION_PREFIX}${token}`,
            }
        });

        const resData: MessageDTO[] = await res.json();
        console.log('Getting messages: ', resData);
        dispatch({type: actionTypes.GET_ALL_MESSAGES, payload: resData});
    } catch (error: any) {
        console.error('Getting messages failed: ', error);
    }
};

