import { combineReducers } from '@reduxjs/toolkit';
import authedUser from './authedUser';
import loading from './loading';
import questions from './questions';
import users from './users';

export default combineReducers({ authedUser, users, questions, loading });
