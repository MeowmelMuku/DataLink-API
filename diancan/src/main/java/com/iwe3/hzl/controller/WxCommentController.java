package com.iwe3.hzl.controller;

import com.iwe3.hzl.pojo.Comment;
import com.iwe3.hzl.service.CommentService;
import com.iwe3.hzl.util.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseBody;

@Controller
@RequestMapping("/wx")
public class WxCommentController {
    @Autowired
    private CommentService commentService;

    @RequestMapping("/getAllComment")
    @ResponseBody
    public Result getAllComment(String openid) {
        return commentService.getAllComment(openid);
    }

    @RequestMapping("/deleteComment")
    @ResponseBody
    public Result deleteComment(String commentId, String openid) {
        return commentService.deleteComment(commentId, openid);
    }

    @RequestMapping("/submitComment")
    @ResponseBody
    public Result submitComment(Comment comment) {
        return commentService.submitComment(comment);
    }

    @RequestMapping("/checkComment")
    @ResponseBody
    public Result checkComment(String orderId) {
        System.out.println(orderId);
        return commentService.checkComment(orderId);

    }

}