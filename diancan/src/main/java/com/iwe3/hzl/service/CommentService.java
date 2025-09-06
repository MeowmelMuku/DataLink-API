package com.iwe3.hzl.service;

import com.iwe3.hzl.pojo.Comment;
import com.iwe3.hzl.util.Result;

public interface CommentService {
    Result getAllComment(String openid);

    Result deleteComment(String commentId, String openid);

    Result submitComment(Comment comment);

    Result checkComment(String orderId);
}