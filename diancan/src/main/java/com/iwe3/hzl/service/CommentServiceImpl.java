package com.iwe3.hzl.service;

import com.iwe3.hzl.dao.CommentDao;
import com.iwe3.hzl.pojo.Comment;
import com.iwe3.hzl.pojo.MyComment;
import com.iwe3.hzl.util.Result;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class CommentServiceImpl implements CommentService {
    @Autowired
    private CommentDao commentDao;

    @Override
    public Result getAllComment(String openid) {
        Result res = new Result();
        try {
            List<MyComment> comments = commentDao.getAllComment(openid);
            System.out.println(comments);
            res.setData(comments);
        } catch (Exception e) {
            res.setMessage("查询失败");
        }
        return res;
    }

    @Override
    public Result deleteComment(String commentid, String openid) {
        Result res = new Result();
        try {
            commentDao.deleteComment(commentid, openid);
            res.setMessage("删除成功");
        } catch (Exception e) {
            res.setMessage("删除失败");
        }
        return res;
    }

    @Override
    public Result submitComment(Comment comment) {
        Result res = new Result();
        try {
            commentDao.submitComment(comment);
            commentDao.updateOrder(comment.getOrderId() + "");
            res.setMessage("评论成功");
        } catch (Exception e) {
            System.out.println(e);
            res.setMessage("评论失败");

        }
        return res;

    }

    @Override
    public Result checkComment(String orderId) {
        Result res = new Result();
        res.setData(commentDao.checkComment(orderId));
        System.out.println(commentDao.checkComment(orderId));
        return res;
    }
}